"use client";

import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { ArrowRight, BadgeCheck, Check, ChevronDown, ChevronLeft, ChevronRight, Droplets, Instagram, Menu, MessageCircle, Moon, Play, Search, ShieldCheck, Sparkles, Star, Sun, Twitter, X, Youtube } from "lucide-react";
import { PRODUCTS, CONCERNS, FAQS, REVIEWS, INGREDIENTS, NAV_LINKS, whatsappUrl } from "@/data/lowkeyData";
import {
  SplitHeading,
  WavyText,
  ExplosiveHeading,
  CornerFrame,
  ChameleonSvg,
  HeroTitle,
  ShowcaseCarousel,
} from "@/components/ui";

export default function CtaSection({ enquiryLink }) {
  return (
    jsx("section",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-16",children:jsxs("div",{className:"cta-panel relative overflow-hidden bg-[var(--maroon)] text-white rounded-[28px] px-5 py-12 sm:p-14 text-center",children:[jsx(ChameleonSvg,{id:"chameleon-cta",className:"w-[280px] h-[280px] -top-16 -right-16 opacity-30"}),jsx(ChameleonSvg,{id:"chameleon-cta-2",className:"w-[220px] h-[220px] -bottom-16 -left-16 opacity-25"}),jsx("div",{className:"absolute -top-10 -left-10 w-48 h-48 rounded-full bg-white/5"}),jsx("div",{className:"absolute -bottom-12 -right-8 w-56 h-56 rounded-full bg-[var(--gold)]/15"}),jsx(ExplosiveHeading,{text:"Discover LOWKEY",className:"relative font-black tracking-tight text-[clamp(2.3rem,7vw,4.2rem)] leading-[0.95]"}),jsx("p",{className:"relative text-white/75 mt-4 max-w-[560px] mx-auto leading-relaxed",children:"Two essentials. One simple routine. Explore the Facewash and Vitamin C Serum, and see what gentle skincare can look like."}),jsxs("div",{className:"relative mt-7 flex flex-wrap justify-center gap-3",children:[jsx("a",{href:whatsappUrl("Hi LOWKEY, I want to know more about LOWKEY."),target:"_blank",rel:"noopener",className:"bg-white text-[var(--maroon)] px-6 py-3.5 rounded-full font-bold text-sm",children:"Enquire on WhatsApp"}),jsx("a",{href:"https://instagram.com/lowkey",target:"_blank",rel:"noopener",className:"border border-white/40 px-6 py-3.5 rounded-full font-bold text-sm",children:"Follow on Instagram"})]}),jsxs("p",{className:"relative mt-5 text-xs text-white/60 flex items-center justify-center gap-2",children:[jsx(Sparkles,{className:"w-4 h-4"})," Gentle • Dermatologist tested • Vegan & cruelty free"]})]})})
  );
}
