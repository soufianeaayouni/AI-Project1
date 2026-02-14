"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollTargetRef: React.RefObject<HTMLDivElement | null>;
}

function SectionOverlay({
  product,
  sectionKey,
  progressStart,
  progressEnd,
  scrollTargetRef,
}: {
  product: Product;
  sectionKey: "section1" | "section2" | "section3" | "section4";
  progressStart: number;
  progressEnd: number;
  scrollTargetRef: React.RefObject<HTMLDivElement | null>;
}) {
  const section = product[sectionKey];

  const { scrollYProgress } = useScroll({
    target: scrollTargetRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [
      progressStart - 0.05,
      progressStart,
      progressEnd - 0.05,
      progressEnd,
    ],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [
      progressStart - 0.05,
      progressStart,
      progressEnd - 0.05,
      progressEnd,
    ],
    [40, 0, 0, -40]
  );

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center items-center px-6"
      style={{ opacity, y }}
    >
      <div className="text-center max-w-4xl">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl tracking-tight">
          {section.title}
        </h2>
        {section.subtitle && (
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mt-4 font-light drop-shadow-lg">
            {section.subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function ProductTextOverlays({ product, scrollTargetRef }: ProductTextOverlaysProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="sticky top-0 h-screen">
        <SectionOverlay product={product} scrollTargetRef={scrollTargetRef} sectionKey="section1" progressStart={0.05} progressEnd={0.2} />
        <SectionOverlay product={product} scrollTargetRef={scrollTargetRef} sectionKey="section2" progressStart={0.22} progressEnd={0.4} />
        <SectionOverlay product={product} scrollTargetRef={scrollTargetRef} sectionKey="section3" progressStart={0.42} progressEnd={0.6} />
        <SectionOverlay product={product} scrollTargetRef={scrollTargetRef} sectionKey="section4" progressStart={0.62} progressEnd={0.85} />
      </div>
    </div>
  );
}
