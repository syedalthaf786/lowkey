"use client";

import React from "react";
import { ArrowRight, BadgeCheck, Sparkles, Star } from "lucide-react";
import {
  ChameleonSvg,
  HeroTitle,
  ShowcaseCarousel,
  WavyText,
} from "@/components/ui";

export default function HeroSection({ setSelectedProductKey, enquiryLink }) {
  return (
    <section className="hero-section bg-[var(--cream-2)] relative overflow-hidden lg:overflow-hidden box-border">
      <ChameleonSvg
        id="chameleon-hero"
        className="w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] -top-10 -right-10 lg:right-0 opacity-40"
      />
      <ChameleonSvg
        id="chameleon-hero-2"
        className="w-[200px] h-[200px] bottom-0 left-[38%] hidden lg:block opacity-30"
      />
      <div className="hero-container relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-10 lg:pb-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-10 items-center lg:max-w-[1200px] lg:px-6 lg:py-10 box-border lg:overflow-hidden">
        <div className="min-w-0 overflow-hidden">
          <p className="inline-flex items-center gap-2 bg-white border border-[var(--gold)]/70 text-[var(--maroon)] text-[10px] sm:text-[11px] font-black tracking-[0.16em] px-3 py-2 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[var(--gold)]" />
            2-STEP GLOW ROUTINE • MADE FOR INDIAN SKIN
          </p>
          <HeroTitle />
          <p className="mt-5 text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted)] max-w-[540px] font-medium">
            <WavyText text="Two essentials. One simple routine. Gentle skincare that actually works — no 10-step routine, no harsh chemicals." />
          </p>
          <div className="mt-7 flex flex-wrap gap-3 max-w-full box-border">
            <a
              href="#duo"
              className="inline-flex items-center gap-2 bg-[var(--maroon)] text-white px-6 py-3.5 rounded-full font-bold text-sm hover:bg-[var(--maroon-2)] transition-colors"
            >
              Discover <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={enquiryLink("LOWKEY.")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center px-6 py-3.5 rounded-full font-bold text-sm border-2 border-[var(--maroon)] text-[var(--maroon)] hover:bg-white transition-colors"
            >
              Enquire Now
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] font-bold">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-[var(--gold)] text-[var(--gold)]" />
              4.9★ Rated
            </span>
            <span className="hidden sm:block w-px h-4 bg-[var(--line)]" />
            <span>10,000+ Happy Customers</span>
            <span className="hidden sm:block w-px h-4 bg-[var(--line)]" />
            <span className="flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4 text-[var(--maroon)]" />
              Dermatologically Tested
            </span>
          </div>
        </div>
        <ShowcaseCarousel
          onViewDetails={setSelectedProductKey}
          enquiryLink={enquiryLink}
        />
      </div>
    </section>
  );
}
