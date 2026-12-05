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

export default function FaqSection({ openFaq, setOpenFaq }) {
  return (
    jsxs("section",{id:"faq",className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)] text-center",children:"FAQ"}),jsx(SplitHeading,{text:"Questions, answered.",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2 text-center"}),jsx("div",{className:"mt-8 space-y-3",children:FAQS.map((m,k)=>{let Q=openFaq===k;return jsxs("div",{className:"bg-white border border-[var(--line)] rounded-2xl overflow-hidden",children:[jsxs("button",{onClick:()=>setOpenFaq(Q?null:k),"aria-expanded":Q,className:"w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold",children:[jsx("span",{children:m.q}),jsx("span",{className:`shrink-0 w-8 h-8 rounded-full grid place-items-center transition-transform ${Q?"bg-[var(--maroon)] text-white rotate-180":"bg-[var(--cream-2)]"}`,children:jsx(ChevronDown,{className:"w-4 h-4"})})]}),Q&&jsx("p",{className:"px-5 pb-5 text-sm leading-relaxed text-[var(--muted)]",children:m.a})]},m.q)})})]})
  );
}
