"use client";

import { useState, useEffect, useRef } from "react";
import { PRODUCTS, NAV_LINKS, whatsappUrl } from "@/data/lowkeyData";
import { CustomCursor, TopMarquee, ParallaxBand, ProductMarquee } from "@/components/ui";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhySection from "@/components/WhySection";
import ProductsSection from "@/components/ProductsSection";
import DuoSection from "@/components/DuoSection";
import RoutineSection from "@/components/RoutineSection";
import IngredientsSection from "@/components/IngredientsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CommunitySection from "@/components/CommunitySection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import ProductModal from "@/components/ProductModal";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeConcern, setActiveConcern] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const [videoModal, setVideoModal] = useState<string | null>(null);
  const [theme, setTheme] = useState("light");
  const [themeRecordId, setThemeRecordId] = useState<string | null>(null);
  const [selectedProductKey, setSelectedProductKey] = useState<string | null>(null);
  const themeLoadedRef = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await (
          await fetch("actions", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ action: "records.list", args: { collection: "theme_preference" } }),
          })
        )
          .json()
          .catch(() => null);
        if (cancelled) return;
        const rec = res?.data?.records?.[0];
        if (rec?.value?.theme === "dark" || rec?.value?.theme === "light") {
          setTheme(rec.value.theme);
          if (rec.id) setThemeRecordId(rec.id);
        }
      } catch (error) {
        console.error("Unable to load the saved theme preference.", error);
      } finally {
        if (!cancelled) themeLoadedRef.current = true;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleTheme = async () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (!themeLoadedRef.current) return;
    try {
      if (themeRecordId) {
        await fetch("actions", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            action: "records.replace",
            args: { collection: "theme_preference", id: themeRecordId, value: { theme: nextTheme } },
          }),
        });
      } else {
        const res = await (
          await fetch("actions", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              action: "records.create",
              args: {
                collection: "theme_preference",
                value: { theme: nextTheme },
                idempotency_key: `theme-${nextTheme}-${Date.now()}`,
              },
            }),
          })
        )
          .json()
          .catch(() => null);
        if (res?.data?.id) setThemeRecordId(res.data.id);
      }
    } catch {}
  };

  const enquiryLink = (item: string) =>
    whatsappUrl(`Hi LOWKEY, I want to know more about ${item}`);

  const filteredProducts = (["facewash", "serum"] as const).filter((key) => {
    const prod = PRODUCTS[key];
    const matchesConcern = activeConcern === "All" || prod.concerns.includes(activeConcern);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === "" ||
      prod.name.toLowerCase().includes(q) ||
      prod.short.toLowerCase().includes(q);
    return matchesConcern && matchesSearch;
  });

  const selectedProduct = selectedProductKey
    ? PRODUCTS[selectedProductKey as keyof typeof PRODUCTS]
    : null;

  return (
    <div
      data-safe-area-inset-root={true}
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      className="min-h-[100dvh] bg-white text-[var(--ink)] overflow-x-clip"
    >
      <CustomCursor />

      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }} focusable="false">
        <defs>
          <filter id="lowkey-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>
      </svg>

      <AnnouncementBar />

      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        navLinks={NAV_LINKS}
      />

      <TopMarquee />

      <main id="top">
        <HeroSection setSelectedProductKey={setSelectedProductKey} enquiryLink={enquiryLink} />
        <WhySection />
        <ProductsSection
          activeConcern={activeConcern}
          setActiveConcern={setActiveConcern}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredProducts={filteredProducts}
          setSelectedProductKey={setSelectedProductKey}
          enquiryLink={enquiryLink}
        />
        <ParallaxBand />
        <DuoSection enquiryLink={enquiryLink} setSelectedProductKey={setSelectedProductKey} />
        <RoutineSection />
        <IngredientsSection />
        <ReviewsSection videoModal={videoModal} setVideoModal={setVideoModal} />
        <CommunitySection
          enquiryLink={enquiryLink}
          videoModal={videoModal}
          setVideoModal={setVideoModal}
        />
        <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <CtaSection enquiryLink={enquiryLink} />
      </main>

      <ProductMarquee />

      <Footer navLinks={NAV_LINKS} enquiryLink={enquiryLink} />

      <ProductModal
        selectedProduct={selectedProduct}
        setSelectedProductKey={setSelectedProductKey}
        enquiryLink={enquiryLink}
      />
    </div>
  );
}
