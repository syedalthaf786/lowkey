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

export default function Footer({ navLinks, enquiryLink }) {
  return (
    jsxs("footer",{className:"site-footer bg-[var(--maroon)] text-white",children:[jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 gap-8",children:[jsxs("div",{children:[jsxs("div",{className:"flex items-center gap-2",children:[jsx("img",{src:"/images/hero.jpg",alt:"", "aria-hidden":"true",className:"h-11 w-11 rounded-full object-cover border border-[var(--gold)]"}),jsx("span",{className:"text-2xl font-black tracking-[0.14em]",children:"LOWKEY"})]}),jsx("p",{className:"text-sm text-white/70 mt-3 leading-relaxed max-w-[300px]",children:"Glow, Naturally. Premium, gentle skincare made for Indian skin."}),jsxs("div",{className:"mt-5 flex gap-3","aria-label":"Social media",children:[jsx("a",{href:"https://instagram.com/lowkey",target:"_blank",rel:"noopener",className:"social-icon","aria-label":"LOWKEY on Instagram",children:jsx(Instagram,{className:"w-5 h-5"})}),jsx("a",{href:whatsappUrl("Hi LOWKEY, I want to know more about LOWKEY."),target:"_blank",rel:"noopener",className:"social-icon","aria-label":"LOWKEY on WhatsApp",children:jsx(MessageCircle,{className:"w-5 h-5"})}),jsx("a",{href:"https://youtube.com/@lowkey",target:"_blank",rel:"noopener",className:"social-icon","aria-label":"LOWKEY on YouTube",children:jsx(Youtube,{className:"w-5 h-5"})}),jsx("a",{href:"https://x.com/lowkey",target:"_blank",rel:"noopener",className:"social-icon","aria-label":"LOWKEY on X",children:jsx(Twitter,{className:"w-5 h-5"})})]})]}),jsxs("div",{className:"text-sm space-y-2",children:[jsx("a",{href:whatsappUrl("Hi LOWKEY, I want to know more about LOWKEY."),target:"_blank",rel:"noopener",className:"block font-bold hover:text-[var(--gold-soft)]",children:"WhatsApp: +91 99999 99999"}),jsxs("p",{children:["Instagram: ",jsx("span",{className:"font-bold",children:"@lowkey"})]}),jsx("a",{href:"mailto:hello@lowkey.in",className:"block hover:text-[var(--gold-soft)]",children:"hello@lowkey.in"}),jsx("p",{className:"text-white/70 text-xs pt-2",children:"Gentle • Dermatologist Tested • Vegan & Cruelty Free"})]})]}),jsxs("div",{className:"border-t border-white/15 py-4 text-center text-xs text-white/60 px-4",children:["© ",new Date().getFullYear()," LOWKEY. All rights reserved."]})]})
  );
}
