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

export default function AnnouncementBar() {
  return (
    jsxs("div",{className:"bg-[var(--maroon)] text-white text-center px-4 py-2.5 text-[11px] sm:text-[12px] font-bold tracking-[0.08em] uppercase",children:["Glow, Naturally ",jsx("span",{className:"mx-1 text-[var(--gold)]",children:"|"})," Dermatologist Tested ",jsx("span",{className:"mx-1 text-[var(--gold)]",children:"|"})," Vegan & Cruelty Free"]})
  );
}
