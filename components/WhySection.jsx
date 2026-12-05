"use client";

import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { ArrowRight, BadgeCheck, Check, ChevronDown, ChevronLeft, ChevronRight, Droplets, Instagram, Menu, MessageCircle, Moon, Play, Search, ShieldCheck, Sparkles, Star, Sun, Twitter, X, Youtube } from "lucide-react";
import { PRODUCTS, CONCERNS, FAQS, REVIEWS, INGREDIENTS, NAV_LINKS } from "@/data/lowkeyData";
import {
  SplitHeading,
  WavyText,
  ExplosiveHeading,
  CornerFrame,
  ChameleonSvg,
  HeroTitle,
  ShowcaseCarousel,
} from "@/components/ui";

export default function WhySection() {
  return (
    jsx("div",{id:"why",className:"bg-white border-b border-[var(--line)]",children:jsx("div",{className:"max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] sm:text-[12px] font-black tracking-[0.14em] text-center",children:["DERMATOLOGICALLY TESTED","PARABEN FREE","FOR ALL SKIN TYPES","CRUELTY FREE","VEGAN"].map((m,k,Q)=>jsxs("span",{className:"flex items-center gap-6",children:[jsxs("span",{className:"flex items-center gap-1.5",children:[jsx(Check,{className:"w-4 h-4 text-[var(--maroon)]"}),m]}),k<Q.length-1&&jsx("span",{className:"hidden sm:inline text-[var(--gold)]","aria-hidden":"true",children:"•"})]},m))})})
  );
}
