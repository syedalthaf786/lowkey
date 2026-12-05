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

export default function CommunitySection({ enquiryLink, videoModal, setVideoModal }) {
  return (
    jsxs("section",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)]",children:"WATCH IT. LOVE IT."}),jsx(SplitHeading,{text:"See the glow in action.",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2"}),jsx("div",{className:"grid sm:grid-cols-3 gap-4 mt-8",children:[{img:"/images/facewash.webp",alt:"Gentle Gel Facewash - Vitamin C + Hyaluronic",label:"The Gentle Cleanse",tag:"Facewash • 100ml"},{img:"/images/serum.webp",alt:"10% Vitamin C + E Face Serum with 5% Niacinamide",label:"The Glow Drop",tag:"Serum • 30ml"},{img:"/images/facewash.webp",alt:"Gentle Gel Facewash - Vitamin C + Hyaluronic",label:"The 2-Step Routine",tag:"Duo • Morning + Night"}].map((m,k)=>jsxs("div",{className:"relative rounded-[22px] overflow-hidden border border-[var(--line)] bg-[var(--cream-2)] group","data-cursor-view":"true",children:[jsx("div",{role:"img","aria-label":m.alt,className:"svg-filter-img w-full aspect-[4/5] sm:aspect-[3/4] bg-cover bg-center",style:{backgroundImage:`url(${m.img})`}}),jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"}),jsx("button",{onClick:()=>setVideoModal(videoModal===k?null:k),"aria-label":videoModal===k?`Pause ${m.label}`:`Play ${m.label}`,className:"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white text-[var(--maroon)] grid place-items-center shadow-xl hover:scale-105 transition-transform",children:videoModal===k?jsx("span",{className:"font-black text-sm",children:"II"}):jsx(Play,{className:"w-6 h-6 fill-current ml-1"})}),jsxs("div",{className:"absolute bottom-0 left-0 right-0 p-4 text-white",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.16em] text-[var(--gold-soft)]",children:videoModal===k?"NOW PLAYING • PREVIEW":"WATCH IT. LOVE IT."}),jsx("p",{className:"font-black text-lg mt-1",children:m.label}),jsx("p",{className:"text-xs text-white/80",children:m.tag})]})]},m.label))})]})
  );
}
