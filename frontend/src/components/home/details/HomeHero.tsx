"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, BedDouble, Bath, CarFront, ArrowRight, MoveDiagonal } from "lucide-react";
import { HomeDesign } from "@/types/home";
import { luxeEase } from "@/components/common/motion";

type Props = { home: HomeDesign };

export default function HomeHero({ home }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.4]);

  return (
    <section className="relative h-[92dvh] min-h-[580px] overflow-hidden bg-[#0A1628]">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={home.image || home.hero_image_url || "/placeholder-home.jpg"}
          alt={home.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/85 via-[#0A1628]/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20"
      >
        <div className="w-full max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxeEase }}
            className="inline-block rounded-full border border-[#D8C7A4]/30 bg-[#D8C7A4]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D8C7A4]"
          >
            {home.category || "Signature Collection"}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: luxeEase }}
            className="mt-5 font-display text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-[#F5F0E6]"
          >
            {home.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: luxeEase }}
            className="mt-5 max-w-xl"
          >
            <p
              className={`text-base leading-7 text-[#F5F0E6]/70 transition-all duration-300 sm:text-lg ${
                isExpanded ? "max-h-[280px] overflow-y-auto" : "line-clamp-3"
              }`}
            >
              {home.description}
            </p>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 flex items-center gap-2 text-sm font-medium text-[#D8C7A4] transition hover:text-white"
            >
              {isExpanded ? "Read Less" : "Read More"}
              <ArrowRight size={15} className={`transition-transform ${isExpanded ? "rotate-90" : ""}`} />
            </button>
          </motion.div>

          {/* Specs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: luxeEase }}
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4"
          >
            {[
              { icon: BedDouble, label: "Bedrooms", value: home.beds },
              { icon: Bath, label: "Bathrooms", value: home.baths },
              { icon: CarFront, label: "Garage", value: home.garage },
              { icon: MoveDiagonal, label: "House Size", value: home.houseSize },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-3.5"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="shrink-0 text-[#D8C7A4]" size={18} />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">{item.label}</p>
                    <p className="text-lg font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Price + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: luxeEase }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">From</p>
              <p className="mt-1 text-3xl font-semibold text-[#D8C7A4] sm:text-4xl">{home.price}</p>
            </div>

            <button className="flex items-center gap-3 rounded-full bg-[#D8C7A4] px-7 py-3.5 text-sm font-semibold text-[#0A1628] transition hover:bg-[#E8D9B8]">
              Enquire Now
              <ArrowRight size={17} />
            </button>

            <button
              aria-label="Save home"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C7A4]/35 bg-[#D8C7A4]/10 text-[#D8C7A4] transition hover:border-[#D8C7A4] hover:bg-[#D8C7A4]/20"
            >
              <Heart size={19} color="#D8C7A4" strokeWidth={1.8} />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}