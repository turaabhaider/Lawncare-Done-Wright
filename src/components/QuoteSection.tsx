import React from "react";
import { ExternalLink, Mail, MapPin, Phone, Navigation } from "lucide-react";
import { BUSINESS_INFO } from "../data/lawnCareData";

const MAP_QUERY = encodeURIComponent("Richmond, VA");
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&z=10&output=embed`;
const MAP_OPEN_SRC = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const QuoteSection: React.FC = () => {
  const quoteMailto = `${BUSINESS_INFO.emailHref}?subject=${encodeURIComponent(
    "Free Lawn Care Estimate — Lawncare Done Wright"
  )}`;

  return (
    <section id="contact" className="py-24 bg-[#173D32] text-[#F8F7F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
              Service Area &amp; Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Ready for Crisp Lines?
            </h2>
            <p className="text-sm sm:text-base text-[#F8F7F1]/80 leading-relaxed">
              Serving {BUSINESS_INFO.serviceArea}. Explore our coverage map or
              reach out directly by phone or email to schedule recurring mowing,
              mulching, or seasonal cleanup.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1] text-[#252B28] hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#173D32] text-[#C7AD78] flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#173D32]/70 font-bold">
                    Phone
                  </p>
                  <p className="text-sm font-bold text-[#173D32]">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1] text-[#252B28] hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#173D32] text-[#C7AD78] flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#173D32]/70 font-bold">
                    Email
                  </p>
                  <p className="text-sm font-bold text-[#173D32] break-all">
                    {BUSINESS_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={quoteMailto}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C7AD78] text-[#173D32] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#F8F7F1] transition-colors"
                >
                  <Mail size={15} />
                  Request Quote via Email
                </a>
                <a
                  href={MAP_OPEN_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F8F7F1]/12 border border-[#F8F7F1]/25 text-[#F8F7F1] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#F8F7F1]/20 transition-colors"
                >
                  <Navigation size={15} />
                  Open Map
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#F8F7F1] p-3 shadow-card overflow-hidden">
              <div className="relative h-[430px] sm:h-[490px] rounded-[1.5rem] overflow-hidden bg-[#A8BDA8]/25">
                <iframe
                  title="Lawncare Done Wright service area map — Richmond, VA"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>

              <div className="px-4 pt-4 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#252B28]">
                <div className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-[#173D32] shrink-0" />
                  <span className="text-sm font-semibold text-[#173D32]">
                    {BUSINESS_INFO.serviceArea}
                  </span>
                </div>
                <a
                  href={MAP_OPEN_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-bold text-[#173D32] hover:text-[#C7AD78] transition-colors"
                >
                  Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;