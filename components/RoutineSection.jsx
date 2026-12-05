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

export default function RoutineSection() {
  return (
    jsxs("section",{id:"routine",className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[jsx("p",{className:"text-[11px] font-black tracking-[0.24em] text-[var(--gold)]",children:"HOW IT WORKS"}),jsx(SplitHeading,{text:"A routine you will actually follow.",className:"font-black tracking-tight text-[clamp(2.1rem,6vw,3.5rem)] leading-none mt-2"}),jsx("div",{className:"grid md:grid-cols-3 gap-4 mt-8",children:[{n:"01",icon:Droplets,title:"Cleanse",when:"Morning + Night",text:"Wash with Gentle Gel Facewash. Massage, rinse and pat dry.",product:"Gentle Gel Facewash"},{n:"02",icon:Sparkles,title:"Treat (Serum)",when:"Morning",text:"Apply 2–3 drops of Vitamin C Serum to face and neck.",product:"10% Vitamin C Serum"},{n:"03",icon:ShieldCheck,title:"Glow",when:"Every day",text:"Follow with sunscreen before stepping out. Glow, naturally.",product:"Your sunscreen"}].map((m)=>jsxs("div",{className:"bg-[var(--cream-2)] border border-[var(--line)] rounded-[22px] p-6",children:[jsx("span",{className:"w-[56px] h-[56px] rounded-full bg-[var(--maroon)] text-white grid place-items-center font-black",children:m.n}),jsx("p",{className:"text-[11px] tracking-[0.18em] font-black text-[var(--gold)] mt-4",children:m.when}),jsxs("h3",{className:"font-black text-2xl mt-1 flex items-center gap-2",children:[jsx(m.icon,{className:"w-5 h-5 text-[var(--maroon)]"}),m.title]}),jsx("p",{className:"text-sm text-[var(--muted)] leading-relaxed mt-2",children:m.text}),jsx("p",{className:"mt-4 inline-block bg-white text-[13px] font-bold px-3 py-1.5 rounded-full",children:m.product})]},m.n))})]})
  );
}
