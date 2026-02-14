"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/20 border-b border-white/20"
          : "backdrop-blur-md bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          {/* Abstract Lightning/Banana SVG Icon */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform group-hover:scale-110"
          >
            <path
              d="M18 4L12 18H22L10 32L16 18H6L18 4Z"
              fill="url(#navbar-gradient)"
              stroke="white"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient
                id="navbar-gradient"
                x1="6"
                y1="4"
                x2="30"
                y2="32"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FFB74D" />
                <stop offset="1" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
          <span
            className="text-xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-pink-500 bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #FB923C, #EC4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Nano Banana
          </span>
        </a>

        <motion.a
          href="#buy"
          className="relative px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-500 overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">Order Now</span>
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              boxShadow: "0 0 40px rgba(251, 146, 60, 0.8), 0 0 80px rgba(236, 72, 153, 0.4)",
            }}
          />
        </motion.a>
      </nav>
    </motion.header>
  );
}
