"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const product = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--product-gradient",
      product.gradient
    );
  }, [product.gradient]);

  const goToPrev = () => {
    setCurrentIndex((i) => (i === 0 ? products.length - 1 : i - 1));
  };

  const goToNext = () => {
    setCurrentIndex((i) => (i === products.length - 1 ? 0 : i + 1));
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Flavor Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all"
        aria-label="Previous flavor"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={goToNext}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all"
        aria-label="Next flavor"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Bottom Pill Menu */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur-xl border border-white/20">
        {products.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setCurrentIndex(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === currentIndex
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Switch to ${p.name}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Hero Scroll Experience */}
          <section className="relative min-h-screen">
            <div className="relative">
              <ProductBottleScroll ref={scrollRef} product={product} />
              <ProductTextOverlays product={product} scrollTargetRef={scrollRef} />
            </div>
          </section>

          {/* Product Details Section */}
          <section id="details" className="py-24 px-6">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-6">
                {product.detailsSection.title}
              </h2>
              <p className="text-xl text-white/90 leading-relaxed">
                {product.detailsSection.description}
              </p>
              <div className="mt-12 aspect-video rounded-2xl overflow-hidden bg-white/10 backdrop-blur flex items-center justify-center">
                <span className="text-white/60">
                  [{product.detailsSection.imageAlt} Image]
                </span>
              </div>
            </motion.div>
          </section>

          {/* Freshness Section */}
          <section className="py-24 px-6 bg-black/10">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-6">
                {product.freshnessSection.title}
              </h2>
              <p className="text-xl text-white/90 leading-relaxed">
                {product.freshnessSection.description}
              </p>
            </motion.div>
          </section>

          {/* Buy Now Section */}
          <section id="buy" className="py-24 px-6">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {product.name}
              </h2>
              <p className="text-white/80 mb-8">{product.description}</p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {product.buyNowSection.processingParams.map((param) => (
                  <span
                    key={param}
                    className="px-4 py-2 rounded-full bg-white/20 text-white text-sm"
                  >
                    {param}
                  </span>
                ))}
              </div>
              <div className="mb-8">
                <span className="text-5xl font-bold text-white">
                  {product.buyNowSection.price}
                </span>
                <span className="text-white/80 ml-2">
                  {product.buyNowSection.unit}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-md mx-auto px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 text-lg shadow-lg hover:shadow-orange-500/30 transition-shadow"
              >
                Add to Cart
              </motion.button>
              <p className="mt-6 text-white/70 text-sm">
                {product.buyNowSection.deliveryPromise}
              </p>
              <p className="mt-2 text-white/60 text-sm">
                {product.buyNowSection.returnPolicy}
              </p>
            </motion.div>
          </section>

          {/* Next Flavor CTA */}
          {currentIndex < products.length - 1 ? (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="py-16 px-6"
            >
              <motion.button
                onClick={goToNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-4xl mx-auto block relative overflow-hidden"
              >
                <div
                  className="h-24 flex items-center justify-center text-white font-bold text-2xl md:text-3xl"
                  style={{
                    background: products[currentIndex + 1].gradient,
                    clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)",
                  }}
                >
                  Try {products[currentIndex + 1].name} →
                </div>
              </motion.button>
            </motion.section>
          ) : (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="py-16 px-6"
            >
              <motion.button
                onClick={() => setCurrentIndex(0)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-4xl mx-auto block relative overflow-hidden"
              >
                <div
                  className="h-24 flex items-center justify-center text-white font-bold text-2xl md:text-3xl"
                  style={{
                    background: products[0].gradient,
                    clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)",
                  }}
                >
                  Back to {products[0].name} →
                </div>
              </motion.button>
            </motion.section>
          )}
        </motion.div>
      </AnimatePresence>

      <Footer />
    </main>
  );
}
