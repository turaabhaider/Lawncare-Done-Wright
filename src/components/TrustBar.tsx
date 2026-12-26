import React from "react";
import { ShieldCheck, Clock, Sparkles, SlidersHorizontal } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "Commercial-Grade Equipment" },
  { icon: Clock, label: "Consistent Service Windows" },
  { icon: Sparkles, label: "Clean Walkways & Borders" },
  { icon: SlidersHorizontal, label: "Tailored Seasonal Plans" },
];

const TrustBar: React.FC = () => {
  return (
    <section className="bg-white border-y ivory-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x ivory-line">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-3 py-4 lg:py-2 px-4"
              >
                <Icon size={18} className="text-[#C7AD78] shrink-0" />
                <span className="text-sm font-semibold text-[#173D32]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;