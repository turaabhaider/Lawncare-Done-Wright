import React from "react";
import { Star } from "lucide-react";

const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#F8F7F1]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
          Client Standards
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
          Earned Through Consistency.
        </h2>

        <div className="inline-flex flex-col sm:flex-row items-center gap-5 px-8 py-6 rounded-3xl bg-white border ivory-line shadow-soft">
          <div className="flex items-center gap-1 text-[#C7AD78]" aria-label="5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} fill="currentColor" />
            ))}
          </div>
          <div className="text-left">
            <p className="font-serif text-3xl font-bold text-[#173D32] leading-none">
              Reliable Crew Standards
            </p>
            <p className="text-xs text-[#252B28]/75 mt-1">
              Connect your live Google or Facebook review link once published
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;