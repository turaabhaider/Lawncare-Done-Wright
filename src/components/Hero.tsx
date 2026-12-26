import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Scissors, ShieldCheck, Star } from "lucide-react";

const PILLARS = [
  { icon: Scissors, label: "Precision Mowing & Edging" },
  { icon: CalendarCheck, label: "Reliable Weekly Schedules" },
  { icon: ShieldCheck, label: "Residential & Commercial" },
];

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#173D32] text-[#F8F7F1]"
    >
      <img
        src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1920&q=85"
        alt="Freshly mowed estate lawn with clean borders"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#173D32]/95 via-[#173D32]/72 to-[#173D32]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#173D32]/90 via-transparent to-[#173D32]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-32 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7F1]/12 backdrop-blur-md border border-[#C7AD78]/40 text-[11px] uppercase tracking-[0.2em] font-bold text-[#F8F7F1]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7AD78]" />
              Crisp Cuts. Lasting Curb Appeal.
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C7AD78]">
              <Star size={14} fill="currentColor" />
              Detail-First Turf Maintenance
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl xl:text-[4.85rem] font-serif font-medium leading-[1.02] text-white">
            Your Grounds,{" "}
            <span className="italic text-[#A8BDA8] block mt-1">
              Done Wright Every Week.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#F8F7F1]/85 leading-relaxed max-w-xl">
            Lawncare Done Wright delivers sharp edging, seasonal cleanups,
            mulching, and dependable turf care designed to elevate every
            property line.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C7AD78] text-[#173D32] text-sm font-bold hover:bg-[#F8F7F1] transition-colors shadow-soft group"
            >
              Request a Free Quote
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F8F7F1]/10 backdrop-blur-md border border-[#F8F7F1]/35 text-[#F8F7F1] text-sm font-semibold hover:bg-[#F8F7F1]/20 transition-colors"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-[#F8F7F1]/15 bg-[#173D32]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F8F7F1]"
                >
                  <Icon size={16} className="text-[#C7AD78]" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#A8BDA8] font-semibold">
            Lawncare Done Wright
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;