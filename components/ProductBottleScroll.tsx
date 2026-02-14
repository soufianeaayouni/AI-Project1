"use client";

import { useRef, useEffect, useState, forwardRef } from "react";
import { useScroll } from "framer-motion";
import type { Product } from "@/data/products";

const TOTAL_FRAMES = 120;

interface ProductBottleScrollProps {
  product: Product;
}

const ProductBottleScroll = forwardRef<HTMLDivElement, ProductBottleScrollProps>(
  function ProductBottleScroll({ product }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const setRefs = (el: HTMLDivElement | null) => {
    (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
  };
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const rafRef = useRef<number>(0);
  const imagesLoadedRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload all 120 webp images
  useEffect(() => {
    const loadImages = async () => {
      const imgArray: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const src = `${product.folderPath}/${i}.webp`;
        img.src = src;

        img.onload = () => {
          loadedCount++;
          imagesLoadedRef.current = loadedCount;
          if (loadedCount === TOTAL_FRAMES) {
            setLoaded(true);
          }
        };
        img.onerror = () => {
          // Fallback: use a placeholder or first available frame
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setLoaded(true);
          }
        };
        imgArray.push(img);
      }
      setImages(imgArray);
    };

    loadImages();
  }, [product.folderPath]);

  // Resize canvas and draw current frame
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvasContainerRef.current;
    if (!canvas || !container || images.length === 0) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      const displayWidth = Math.floor(rect.width);
      const displayHeight = Math.floor(rect.height);

      const img = images[0];
      const imgAspect = img.naturalWidth > 0 && img.naturalHeight > 0
        ? img.naturalWidth / img.naturalHeight
        : 16 / 9;
      const containerAspect = displayWidth / displayHeight;

      let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

      if (imgAspect > containerAspect) {
        drawHeight = displayHeight;
        drawWidth = displayHeight * imgAspect;
        offsetX = (displayWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = displayWidth;
        drawHeight = displayWidth / imgAspect;
        offsetX = 0;
        offsetY = (displayHeight - drawHeight) / 2;
      }

      canvas.width = Math.floor(displayWidth * dpr);
      canvas.height = Math.floor(displayHeight * dpr);
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
        (canvas as unknown as { _drawWidth: number })._drawWidth = drawWidth;
        (canvas as unknown as { _drawHeight: number })._drawHeight = drawHeight;
        (canvas as unknown as { _offsetX: number })._offsetX = offsetX;
        (canvas as unknown as { _offsetY: number })._offsetY = offsetY;
        (canvas as unknown as { _displayWidth: number })._displayWidth = displayWidth;
        (canvas as unknown as { _displayHeight: number })._displayHeight = displayHeight;
      }
    };

    const drawFrame = (progress: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || images.length === 0) return;

      const frameIndex = Math.min(
        Math.floor(progress * TOTAL_FRAMES),
        TOTAL_FRAMES - 1
      );
      const frame = Math.max(0, frameIndex);
      const img = images[frame];

      const drawWidth = (canvas as unknown as { _drawWidth?: number })._drawWidth;
      const drawHeight = (canvas as unknown as { _drawHeight?: number })._drawHeight;
      const offsetX = (canvas as unknown as { _offsetX?: number })._offsetX ?? 0;
      const offsetY = (canvas as unknown as { _offsetY?: number })._offsetY ?? 0;

      if (img?.complete && img.naturalWidth > 0 && drawWidth && drawHeight) {
        const dispW = (canvas as unknown as { _displayWidth?: number })._displayWidth ?? 800;
        const dispH = (canvas as unknown as { _displayHeight?: number })._displayHeight ?? 600;
        ctx.clearRect(0, 0, dispW, dispH);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const unsub = scrollYProgress.on("change", (v) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(v);
      });
    });

    // Initial draw
    scrollYProgress.get();
    const initialProgress = 0;
    drawFrame(initialProgress);

    return () => {
      ro.disconnect();
      unsub();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [images, scrollYProgress, product.folderPath]);

  return (
    <div
      ref={setRefs}
      className="relative w-full h-[500vh]"
    >
      <div ref={canvasContainerRef} className="sticky top-0 left-0 w-full h-screen flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain max-w-4xl mx-auto"
          style={{ objectFit: "contain" }}
        />
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-sm">
            <p className="text-white/80 text-lg">Loading...</p>
          </div>
        )}
      </div>
    </div>
  );
});
ProductBottleScroll.displayName = "ProductBottleScroll";
export default ProductBottleScroll;
