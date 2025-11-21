"use client";
import Image from "next/image";
import React from "react";
import { cn } from "../../lib/ulits";
import { motion } from "motion/react";

export const LandingImages = () => {
  return (
    <div className="relative">
      <div className="relative min-h-72 sm:min-h-80 md:min-h-100 lg:min-h-140 w-full pt-20 perspective-distant">
        <div className="absolute inset-0 h-full w-full bg-white overflow-hidden rounded-xl" />

        <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="relative perspective-[4000px] shadow-2xl"
          >
            <Image
              src="https://assets.aceternity.com/screenshots/4.jpg"
              alt="Demo 1 for agenforce template"
              height={1080}
              width={1920}
              className={cn(
                "rounded-lg shadow-2xl max-w-[450px] md:max-w-[600px]"
              )}
              style={{
                transform: "rotateY(20deg) rotateX(20deg) rotateZ(-10deg)",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.5, ease: "easeOut" }}
            className="relative perspective-[4000px] -ml-10 md:-ml-20"
          >
            <Image
              src="https://assets.aceternity.com/screenshots/3.jpg"
              alt="Demo 1 for agenforce template"
              height={1080}
              width={1920}
              className={cn(
                "rounded-lg shadow-xl max-w-[350px] md:max-w-[500px]"
              )}
              style={{
                transform: "rotateY(15deg) rotateX(25deg) rotateZ(-10deg)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
