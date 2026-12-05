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

export default function Navbar({ menuOpen, setMenuOpen, searchOpen, setSearchOpen, searchQuery, setSearchQuery, theme, toggleTheme, navLinks }) {
  return (
    jsxs("header", {
  style: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    paddingTop: "env(safe-area-inset-top)",
  },
  className: "bg-white/95 backdrop-blur-md border-b border-[var(--line)]",children:[jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3",children:[jsxs("a",{href:"#top",className:"flex items-center gap-2 min-w-0","aria-label":"LOWKEY home",children:[jsx("img",{src:"/images/hero.jpg",alt:"LOWKEY",className:"h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border border-[var(--gold)]"}),jsxs("span",{className:"leading-none",children:[jsx("span",{className:"block text-[22px] sm:text-[24px] font-black tracking-[0.14em]",children:"LOWKEY"}),jsx("span",{className:"block text-[9px] tracking-[0.22em] text-[var(--muted)] mt-0.5 font-bold",children:""})]})]}),jsx("nav",{className:"hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-bold tracking-wide","aria-label":"Main",children:navLinks.map((m)=>jsx("a",{href:m.href,className:"hover:text-[var(--maroon)] transition-colors",children:m.label},m.href))}),jsxs("div",{className:"flex items-center gap-1.5 sm:gap-2",children:[jsx("button",{onClick:()=>{if(setSearchOpen(!searchOpen),!searchOpen)document.getElementById("products")?.scrollIntoView({behavior:"smooth"})},className:"w-10 h-10 grid place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--cream-2)]","aria-label":"Search products","aria-expanded":searchOpen,children:jsx(Search,{className:"w-5 h-5"})}),jsxs("button",{onClick:toggleTheme,className:"h-10 min-w-10 px-2 sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--line)] hover:bg-[var(--cream-2)]","aria-label":theme==="dark"?"Switch to light theme":"Switch to dark theme","aria-pressed":theme==="dark",children:[theme==="dark"?jsx(Sun,{className:"w-5 h-5"}):jsx(Moon,{className:"w-5 h-5"}),jsx("span",{className:"hidden md:inline text-[13px] font-bold",children:theme==="dark"?"Light":"Dark"})]}),jsx("button",{onClick:()=>setMenuOpen(!menuOpen),className:"lg:hidden w-10 h-10 grid place-items-center rounded-full border border-[var(--line)]","aria-label":"Toggle menu","aria-expanded":menuOpen,children:menuOpen?jsx(X,{className:"w-5 h-5"}):jsx(Menu,{className:"w-5 h-5"})})]})]}),searchOpen&&jsx("div",{className:"border-t border-[var(--line)] px-4 py-3 bg-[var(--cream-2)]",children:jsxs("label",{className:"max-w-7xl mx-auto flex items-center gap-2 bg-white border border-[var(--line)] rounded-full px-4 py-2.5",children:[jsx(Search,{className:"w-4 h-4 text-[var(--muted)] shrink-0"}),jsx("span",{className:"sr-only",children:"Search products"}),jsx("input",{value:searchQuery,onChange:(m)=>setSearchQuery(m.target.value),placeholder:"Search Facewash or Serum…",className:"w-full outline-none text-sm bg-transparent"}),searchQuery&&jsx("button",{onClick:()=>setSearchQuery(""),className:"text-xs font-bold text-[var(--maroon)] shrink-0",children:"Clear"})]})}),menuOpen&&jsx("nav",{className:"lg:hidden border-t border-[var(--line)] px-4 py-3 bg-white","aria-label":"Mobile",children:jsxs("div",{className:"grid gap-1",children:[navLinks.map((m)=>jsx("a",{href:m.href,onClick:()=>setMenuOpen(!1),className:"py-2.5 px-2 rounded-lg font-bold hover:bg-[var(--cream-2)]",children:m.label},m.href)),jsxs("button",{onClick:toggleTheme,className:"mt-2 flex items-center justify-center gap-2 border-2 border-[var(--maroon)] text-[var(--maroon)] py-3 rounded-full font-bold","aria-label":theme==="dark"?"Switch to light theme":"Switch to dark theme","aria-pressed":theme==="dark",children:[theme==="dark"?jsx(Sun,{className:"w-5 h-5"}):jsx(Moon,{className:"w-5 h-5"}),theme==="dark"?"Light theme":"Dark theme"]}),jsx("a",{href:whatsappUrl("Hi LOWKEY, I want to know more about LOWKEY."),target:"_blank",rel:"noopener",className:"mt-2 text-center bg-[var(--maroon)] text-white py-3 rounded-full font-bold",children:"Enquire on WhatsApp"})]})})]})
  );
}
