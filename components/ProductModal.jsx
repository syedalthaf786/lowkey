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

export default function ProductModal({ selectedProduct, setSelectedProductKey, enquiryLink }) {
  return (
    selectedProduct&&jsx("div",{className:"fixed inset-0 z-50 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-4",role:"dialog","aria-modal":"true","aria-label":`${selectedProduct.short} details`,children:jsx("div",{className:"min-h-full flex items-center justify-center px-4",onClick:()=>setSelectedProductKey(null),children:jsxs("div",{className:"bg-white w-full max-w-[560px] rounded-[24px] shadow-2xl overflow-hidden",onClick:(m)=>m.stopPropagation(),children:[jsxs("div",{className:"relative",children:[jsx("img",{src:selectedProduct.image,alt:selectedProduct.name,className:"w-full aspect-[16/9] object-cover"}),jsx("button",{onClick:()=>setSelectedProductKey(null),className:"absolute top-3 right-3 w-9 h-9 grid place-items-center rounded-full bg-white shadow","aria-label":"Close details",children:jsx(X,{className:"w-5 h-5"})}),jsx("span",{className:"absolute top-3 left-3 bg-[var(--maroon)] text-white text-[11px] font-black px-3 py-1.5 rounded-full",children:selectedProduct.badge})]}),jsxs("div",{className:"p-5 sm:p-6",children:[jsxs("div",{className:"flex items-center gap-1.5 text-[13px] font-bold",children:[jsx(Star,{className:"w-4 h-4 fill-[var(--gold)] text-[var(--gold)]"})," ",selectedProduct.rating," ",jsxs("span",{className:"text-[var(--muted)] font-medium",children:["(",selectedProduct.count,")"]})]}),jsx("h2",{className:"font-black text-[22px] sm:text-[26px] leading-snug mt-2 [overflow-wrap:anywhere]",children:selectedProduct.name}),jsx("p",{className:"text-sm text-[var(--muted)] mt-2 leading-relaxed",children:selectedProduct.desc}),jsxs("p",{className:"mt-4 text-sm font-bold",children:["Skin type: ",jsx("span",{className:"font-medium text-[var(--muted)]",children:selectedProduct.skinType})]}),jsxs("p",{className:"mt-1 text-sm font-bold text-[var(--muted)]",children:["MRP ₹",selectedProduct.mrp]}),jsxs("div",{className:"mt-5",children:[jsx("p",{className:"text-[12px] font-black tracking-[0.16em]",children:"BENEFITS"}),jsx("ul",{className:"mt-3 space-y-2",children:selectedProduct.points.map((m)=>jsxs("li",{className:"flex gap-2 text-sm font-medium",children:[jsx(Check,{className:"w-4 h-4 mt-0.5 text-[var(--maroon)] shrink-0"}),m]},m))})]}),jsxs("div",{className:"mt-5",children:[jsx("p",{className:"text-[12px] font-black tracking-[0.16em]",children:"INGREDIENTS"}),jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:selectedProduct.ingredients.map((m)=>jsx("span",{className:"bg-[var(--cream-2)] border border-[var(--line)] rounded-full px-3 py-1.5 text-[13px] font-bold",children:m},m))})]}),jsxs("div",{className:"mt-5",children:[jsx("p",{className:"text-[12px] font-black tracking-[0.16em]",children:"HOW TO USE"}),jsx("p",{className:"mt-2 text-sm leading-relaxed text-[var(--muted)]",children:selectedProduct.howToUse})]}),jsxs("div",{className:"mt-6 flex flex-wrap gap-2",children:[jsx("a",{href:enquiryLink(selectedProduct.name),target:"_blank",rel:"noopener",className:"bg-[var(--maroon)] text-white px-6 py-3 rounded-full text-sm font-bold",children:"Enquire Now"}),jsx("button",{onClick:()=>setSelectedProductKey(null),className:"border-2 border-[var(--maroon)] text-[var(--maroon)] px-6 py-3 rounded-full text-sm font-bold",children:"Close"})]})]})]})})})
  );
}
