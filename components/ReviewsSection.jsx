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

export default function ReviewsSection({ videoModal, setVideoModal }) {
  return (
    jsx("section",{id:"reviews",className:"bg-[var(--cream-2)]",children:jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4",children:[jsxs("div",{children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)]",children:"RESULTS & REVIEWS"}),jsx(SplitHeading,{text:"Loved by real skin.",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2"})]}),jsxs("div",{className:"bg-white border border-[var(--line)] rounded-full px-4 py-2 text-sm font-bold flex items-center gap-2",children:[jsx(Star,{className:"w-4 h-4 fill-[var(--gold)] text-[var(--gold)]"})," 4.9 / 5 • 10,000+ customers"]})]}),jsxs("div",{className:"mt-6 bg-[var(--maroon)] text-white rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between",children:[jsxs("div",{children:[jsx("p",{className:"font-black text-[34px] sm:text-[44px] leading-none",children:"93% saw brighter skin in 4 weeks*"}),jsx("p",{className:"text-white/70 text-sm mt-2",children:"*Based on self-reported results with consistent use."})]}),jsx("div",{className:"flex gap-1 shrink-0",children:Array.from({length:5}).map((m,k)=>jsx(Star,{className:"w-5 h-5 fill-[var(--gold)] text-[var(--gold)]"},k))})]}),jsx("div",{className:"grid md:grid-cols-3 gap-4 mt-5",children:REVIEWS.map((m)=>jsxs("figure",{className:"glass-card bg-white rounded-[20px] border border-[var(--line)] p-6 flex flex-col",children:[jsx("div",{className:"flex gap-1","aria-label":"5 out of 5 stars",children:Array.from({length:5}).map((k,Q)=>jsx(Star,{className:"w-4 h-4 fill-[var(--gold)] text-[var(--gold)]"},Q))}),jsxs("blockquote",{className:"mt-4 leading-relaxed text-[15px] flex-1",children:["“",m.text,"”"]}),jsxs("figcaption",{className:"mt-5 pt-4 border-t border-[var(--line)] flex items-center gap-3",children:[jsx("span",{className:"w-10 h-10 rounded-full bg-[var(--maroon)] text-white grid place-items-center font-black shrink-0",children:m.name[0]}),jsxs("span",{className:"min-w-0",children:[jsx("span",{className:"block font-bold text-sm",children:m.name}),jsx("span",{className:"block text-xs text-[var(--muted)]",children:m.skin})]}),jsxs("span",{className:"ml-auto flex items-center gap-1 text-[11px] font-black text-[var(--maroon)] shrink-0",children:[jsx(BadgeCheck,{className:"w-4 h-4"})," VERIFIED"]})]})]},m.name))})]})})
  );
}
