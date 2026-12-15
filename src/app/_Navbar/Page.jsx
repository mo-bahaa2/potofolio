"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineSun,
  HiOutlineMoon,
} from "react-icons/hi2";
import {
  LuComponent,
  LuFolderCode,
  LuMessageCircle,
  LuArrowUp,
  LuSparkles,
} from "react-icons/lu";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const { isDark, toggleTheme, toggleLang, t } = useApp();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(y > 320);
      setScrollPct(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopLinkClass = (path) =>
    `block py-2 px-3 rounded-sm md:p-0 transition-all duration-300 ease-in-out border-b-2 ${
      pathname === path
        ? "text-sky-600 border-sky-600 dark:text-blue-400 dark:border-blue-400 font-semibold"
        : "text-slate-700 border-transparent hover:border-sky-600 hover:text-sky-600 dark:text-slate-200 dark:hover:text-blue-400 dark:hover:border-blue-400"
    }`;

  const navItems = [
    {
      key: "home",
      name: t.nav.home,
      path: "/",
      icon: <HiOutlineHome className="w-[21px] h-[21px] stroke-[1.75]" />,
    },
    {
      key: "about",
      name: t.nav.about,
      path: "/about",
      icon: <HiOutlineUser className="w-[21px] h-[21px] stroke-[1.75]" />,
    },
    {
      key: "services",
      name: t.nav.services,
      path: "/services",
      icon: <LuComponent className="w-[20px] h-[20px] stroke-[1.75]" />,
    },
    {
      key: "projects",
      name: t.nav.projects,
      path: "/projects",
      icon: <LuFolderCode className="w-[21px] h-[21px] stroke-[1.75]" />,
    },
    {
      key: "vault",
      name: t.nav.vault,
      path: "/vault",
      icon: <LuSparkles className="w-[19px] h-[19px] stroke-[1.75]" />,
    },
    {
      key: "contact",
      name: t.nav.contact,
      path: "/contact",
      icon: <LuMessageCircle className="w-[20px] h-[20px] stroke-[1.75]" />,
    },
  ];

  const mainDockItems = navItems.filter(
    (item) => item.key !== "contact" && item.key !== "vault"
  );
  const vaultItem = navItems.find((item) => item.key === "vault");
  const isVaultActive = mounted && pathname === vaultItem.path;
  const contactItem = navItems.find((item) => item.key === "contact");
  const isContactActive = mounted && pathname === contactItem.path;

  const ThemeIcon = mounted && isDark ? HiOutlineSun : HiOutlineMoon;
  const themeAria = mounted && isDark ? t.nav.themeToLight : t.nav.themeToDark;

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-white/85 dark:bg-[#0a1024]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 sticky top-0 z-50 transition-colors duration-300">
        {/* Mobile Top Bar: fixed physical left/center/right so toggles never jump */}
        <div
          dir="ltr"
          className="md:hidden grid grid-cols-3 items-center px-4 py-3 max-w-screen-xl mx-auto"
        >
          {/* Left: Theme Toggle */}
          <div className="flex justify-start">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeAria}
              title={themeAria}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EAF0F8] hover:bg-slate-200/80 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-white border border-slate-200 dark:border-white/10 transition-all active:scale-95 cursor-pointer"
            >
              <ThemeIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Center: MB Logo */}
          <div className="flex justify-center">
            <Link href="/" className="flex items-center">
              <span className="text-3xl font-extrabold tracking-tight text-sky-600 dark:text-white">
                MB
              </span>
            </Link>
          </div>

          {/* Right: Language Toggle */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.langLabel}
              title={t.nav.langLabel}
              className="h-10 min-w-[44px] px-3.5 rounded-full flex items-center justify-center text-xs font-bold tracking-wide bg-[#EAF0F8] hover:bg-slate-200/80 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-cyan-300 border border-slate-200 dark:border-white/10 transition-all active:scale-95 cursor-pointer"
            >
              {t.nav.langToggle}
            </button>
          </div>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden md:flex max-w-screen-xl items-center justify-between mx-auto px-6 py-3.5">
          {/* Start: Logo */}
          <Link href="/" className="flex items-center">
            <span className="self-center text-3xl lg:text-4xl font-extrabold tracking-tight whitespace-nowrap text-sky-600 dark:text-white">
              MB
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <ul className="font-medium flex items-center gap-8">
            {navItems
              .filter((item) => item.key !== "contact")
              .map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={
                      mounted ? desktopLinkClass(item.path) : desktopLinkClass("")
                    }
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
          </ul>

          {/* End: Controls + Connect Me CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeAria}
              title={themeAria}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#EAF0F8] hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-white border border-slate-200 dark:border-white/10 transition-all active:scale-95 cursor-pointer"
            >
              <ThemeIcon className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.langLabel}
              title={t.nav.langLabel}
              className="h-9 px-3 rounded-full flex items-center justify-center text-xs font-bold bg-[#EAF0F8] hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-cyan-300 border border-slate-200 dark:border-white/10 transition-all active:scale-95 cursor-pointer"
            >
              {t.nav.langToggle}
            </button>

            <Link
              href="/contact"
              className="ms-1 text-white bg-sky-600 hover:bg-sky-700 dark:bg-blue-600 dark:hover:bg-blue-700 font-semibold rounded-xl text-sm px-4 py-2 transition shadow-sm"
            >
              {t.nav.connectMe}
            </Link>
          </div>
        </div>

        {/* Figma Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#0D99FF] via-cyan-400 to-[#A259FF]"
        />
      </nav>

      {/* Mobile Floating Back-to-Top Circular Progress Ring */}
      <AnimatePresence>
        {mounted && showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="md:hidden fixed bottom-[84px] end-4 z-[95] w-11 h-11 rounded-full bg-white/95 dark:bg-[#14192d]/95 backdrop-blur-md shadow-lg border border-slate-200 dark:border-white/15 flex items-center justify-center text-sky-600 dark:text-cyan-300 active:scale-90 transition-transform cursor-pointer"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 44 44"
            >
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.15"
                strokeWidth="2.5"
              />
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="#0D99FF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={119.38}
                strokeDashoffset={119.38 * (1 - scrollPct)}
              />
            </svg>
            <LuArrowUp className="w-4 h-4 relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Figma × Dev Floating Bottom Mobile Dock */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[94%] max-w-[420px]">
        <div className="flex items-center justify-between gap-1 px-2 py-1.5 bg-white/95 dark:bg-[#14192d]/92 backdrop-blur-xl border border-slate-200/90 dark:border-white/12 rounded-2xl shadow-[0_12px_35px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
          {/* Primary Figma Tool / Page Tabs */}
          <div className="flex items-center justify-between flex-1 gap-0.5">
            {mainDockItems.map((item) => {
              const isActive = mounted && pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="relative flex flex-col items-center justify-center flex-1 h-[52px] rounded-xl z-10 transition-transform active:scale-95"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="mobile-active-tab"
                      className="absolute inset-0.5 rounded-xl bg-[#0D99FF]/12 dark:bg-[#0D99FF]/20 border border-[#0D99FF]/55 dark:border-[#0D99FF]/70 shadow-[0_0_16px_-4px_rgba(13,153,255,0.45)] -z-10"
                      transition={{ type: "spring", stiffness: 340, damping: 28 }}
                    >
                      {/* Figma selection corner handles */}
                      <span className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-white dark:bg-[#0d1328] border border-[#0D99FF] rounded-[1px]" />
                      <span className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-white dark:bg-[#0d1328] border border-[#0D99FF] rounded-[1px]" />
                      <span className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-white dark:bg-[#0d1328] border border-[#0D99FF] rounded-[1px]" />
                      <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-white dark:bg-[#0d1328] border border-[#0D99FF] rounded-[1px]" />
                    </motion.div>
                  )}

                  <div
                    className={`transition-all duration-200 flex flex-col items-center justify-center ${
                      isActive
                        ? "text-[#0284C7] dark:text-[#38BDF8] -translate-y-0.5"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {item.icon}
                    <span
                      className={`text-[10px] font-semibold leading-none transition-all duration-200 ${
                        isActive
                          ? "opacity-100 mt-1 max-h-4"
                          : "opacity-0 mt-0 max-h-0 overflow-hidden"
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Figma Toolbar Vertical Divider */}
          <div
            aria-hidden="true"
            className="w-px h-7 bg-slate-200 dark:bg-white/12 mx-1 shrink-0"
          />

          {/* Right Pill: Vault + Contact Actions (Figma UI3 Right Cluster) */}
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 shrink-0">
            {/* Vault (AI & UI Library) */}
            <Link
              href={vaultItem.path}
              className={`relative flex flex-col items-center justify-center min-w-[46px] px-2 h-[48px] rounded-[10px] z-10 transition-all active:scale-95 ${
                isVaultActive
                  ? "text-white"
                  : "text-violet-600 dark:text-violet-300 hover:text-violet-700 dark:hover:text-white"
              }`}
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              {isVaultActive && (
                <motion.div
                  layoutId="mobile-active-tab"
                  className="absolute inset-0 rounded-[10px] bg-[#A259FF] border border-violet-300 shadow-[0_0_16px_-2px_rgba(162,89,255,0.6)] -z-10"
                  transition={{ type: "spring", stiffness: 340, damping: 28 }}
                />
              )}
              {vaultItem.icon}
              <span
                className={`text-[9px] font-semibold leading-none mt-1 ${
                  isVaultActive ? "text-white" : "opacity-90"
                }`}
              >
                {vaultItem.name}
              </span>
            </Link>

            {/* Contact */}
            <Link
              href={contactItem.path}
              className={`relative flex flex-col items-center justify-center min-w-[46px] px-2 h-[48px] rounded-[10px] z-10 transition-all active:scale-95 ${
                isContactActive
                  ? "text-white"
                  : "text-slate-700 dark:text-slate-200 hover:text-sky-600"
              }`}
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              {isContactActive && (
                <motion.div
                  layoutId="mobile-active-tab"
                  className="absolute inset-0 rounded-[10px] bg-[#0D99FF] border border-[#38BDF8] shadow-[0_0_16px_-2px_rgba(13,153,255,0.6)] -z-10"
                  transition={{ type: "spring", stiffness: 340, damping: 28 }}
                />
              )}

              <div className="relative flex flex-col items-center justify-center">
                <div className="relative">
                  {contactItem.icon}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-0.5 -end-1 w-2 h-2 rounded-full ring-2 ${
                      isContactActive
                        ? "bg-emerald-300 ring-[#0D99FF]"
                        : "bg-emerald-500 ring-slate-100 dark:ring-[#1e253b]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[9px] font-semibold leading-none mt-1 ${
                    isContactActive ? "text-white" : "opacity-85"
                  }`}
                >
                  {contactItem.name}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
