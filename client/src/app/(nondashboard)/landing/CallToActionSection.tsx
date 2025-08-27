"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const CallToActionSection = () => {
  return (
    <div
      className="
        relative 
        py-24 
        min-h-[500px]        // Base height for small screens
        md:min-h-[600px] 
        lg:min-h-[700px] 
        xl:min-h-0           // ❌ Remove min-height on large screens
      "
    >
      {/* ✅ Background image: only on small devices */}
      <div className="absolute inset-0 block xl:hidden">
        <Image
          src="/landing-call-to-action.jpg"
          alt="Rentiful Search Section Background"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60" />
      </div>

      {/* ✅ Content that naturally sizes on all screen sizes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl xl:max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">
              Find Your Dream Rental Property
            </h2>
            <p className="text-white mt-2">
              Discover a wide range of rental properties in your desired
              location.
            </p>
          </div>
          <div className="flex justify-center md:justify-start gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block text-primary-700 bg-white rounded-lg px-6 py-3 font-semibold hover:bg-primary-500 hover:text-primary-50"
            >
              Search
            </button>
            <Link
              href="/signup"
              className="inline-block text-white bg-secondary-500 rounded-lg px-6 py-3 font-semibold hover:bg-secondary-600"
              scroll={false}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CallToActionSection;
