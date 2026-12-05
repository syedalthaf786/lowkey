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

export default function DuoSection({ enquiryLink, setSelectedProductKey }) {
  return (
    jsx("section",{id:"duo",className:"bg-[var(--cream-2)] border-y border-[var(--line)]",children:jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)]",children:"THE DUO • BETTER TOGETHER"}),jsx(SplitHeading,{text:"Good To Glow Duo",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2"}),jsxs("div",{className:"glass-card mt-8 grid lg:grid-cols-[1fr_1fr] gap-5 bg-white rounded-[28px] border border-[var(--line)] overflow-hidden",children:[jsxs(CornerFrame,{className:"relative bg-[var(--cream-2)] p-4 sm:p-5",children:[jsx("span",{className:"absolute top-6 left-6 z-10 bg-[var(--maroon)] text-white text-[11px] font-black px-3 py-1.5 rounded-full",children:"THE DUO"}),jsxs("div",{className:"grid grid-cols-2 gap-3",children:[jsxs("div",{className:"rounded-2xl overflow-hidden bg-white","data-cursor-view":"true",children:[jsx("div",{role:"img","aria-label":"Gentle Gel Facewash - Vitamin C + Hyaluronic",className:"corner-img svg-filter-img w-full aspect-square bg-cover bg-center",style:{backgroundImage:`url(${PRODUCTS.facewash.image})`}}),jsx("p",{className:"p-3 text-[12px] font-bold text-center",children:"Gentle Gel Facewash"})]}),jsxs("div",{className:"rounded-2xl overflow-hidden bg-white","data-cursor-view":"true",children:[jsx("div",{role:"img","aria-label":"10% Vitamin C + E Face Serum with 5% Niacinamide",className:"corner-img svg-filter-img w-full aspect-square bg-cover bg-center",style:{backgroundImage:`url(${PRODUCTS.serum.image})`}}),jsx("p",{className:"p-3 text-[12px] font-bold text-center",children:"10% Vitamin C Serum"})]})]}),jsx("p",{className:"text-center text-[13px] font-bold text-[var(--muted)] mt-3",children:"Cleanse + Treat • The complete 2-step routine"})]}),jsxs("div",{className:"p-6 sm:p-8 flex flex-col justify-center",children:[jsx(SplitHeading,{text:"Good To Glow Duo",className:"font-black text-[26px] sm:text-[32px] leading-tight"}),jsx("p",{className:"text-sm text-[var(--muted)] leading-relaxed mt-2",children:"Facewash + Serum, together. The routine your skin will actually stick to — morning and night."}),jsxs("div",{className:"mt-5",children:[jsx("p",{className:"text-[12px] font-black tracking-[0.16em]",children:"WHAT YOU GET"}),jsx("ul",{className:"mt-3 space-y-2",children:["Gentle Gel Facewash — 100ml","10% Vitamin C + E Serum — 30ml","2-step routine guide"].map((m)=>jsxs("li",{className:"flex gap-2 text-sm font-medium",children:[jsx(Check,{className:"w-4 h-4 mt-0.5 text-[var(--maroon)] shrink-0"}),m]},m))})]}),jsxs("div",{className:"mt-6 flex flex-wrap gap-2",children:[jsx("button",{onClick:()=>setSelectedProductKey("facewash"),className:"bg-[var(--maroon)] text-white px-6 py-3.5 rounded-full text-sm font-bold hover:bg-[var(--maroon-2)]",children:"View Facewash Details"}),jsx("button",{onClick:()=>setSelectedProductKey("serum"),className:"border-2 border-[var(--maroon)] text-[var(--maroon)] px-6 py-3.5 rounded-full text-sm font-bold",children:"View Serum Details"}),jsx("a",{href:enquiryLink("the Good To Glow Duo"),target:"_blank",rel:"noopener",className:"border-2 border-[var(--maroon)] text-[var(--maroon)] px-6 py-3.5 rounded-full text-sm font-bold",children:"Enquire About the Duo"})]})]})]})]})})
  );
}
