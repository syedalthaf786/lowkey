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

export default function IngredientsSection() {
  return (
    jsx("section",{id:"ingredients",className:"bg-white border-y border-[var(--line)]",children:jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)]",children:"INSIDE THE FORMULA"}),jsx(SplitHeading,{text:"Ingredients that do the work.",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2"}),jsx("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8",children:INGREDIENTS.map((m)=>jsxs("div",{className:"bg-[var(--cream-2)] border border-[var(--line)] rounded-[20px] p-5",children:[jsx("p",{className:"font-black text-[28px] text-[var(--maroon)]",children:m.pct}),jsx("h3",{className:"font-black text-lg mt-1 [overflow-wrap:anywhere]",children:m.name}),jsx("p",{className:"text-[13px] text-[var(--muted)] leading-relaxed mt-2",children:m.benefit})]},m.name))})]})})
  );
}
