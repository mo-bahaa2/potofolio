"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuWorkflow,
  LuUsers,
  LuNetwork,
  LuSearch,
  LuMap,
  LuLayoutTemplate,
  LuMousePointerClick,
  LuLayers,
  LuLayoutDashboard,
  LuLanguages,
  LuSunMoon,
  LuPlay,
  LuColumns3,
  LuCode,
  LuFrame,
  LuArrowRight,
  LuArrowLeft,
  LuSparkles,
} from "react-icons/lu";
import {
  SiFigma,
  SiFramer,
  SiNotion,
  SiGoogle,
  SiTypescript,
  SiGithub,
} from "react-icons/si";
import { useApp } from "../../context/AppContext";

const SKILL_SECTIONS = [
  {
    id: "ux",
    accent: {
      frameBorder:
        "border-violet-400/40 dark:border-violet-400/25 hover:border-violet-500/60 dark:hover:border-violet-400/45",
      badge:
        "bg-violet-100 text-violet-700 border-violet-300 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30",
      handle: "border-violet-500/60 dark:border-violet-400/60",
      iconBg:
        "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-400/20",
      chipHover:
        "hover:border-violet-400/60 dark:hover:border-violet-400/45 hover:shadow-[0_6px_20px_-6px_rgba(139,92,246,0.3)] dark:hover:shadow-[0_0_22px_-6px_rgba(167,139,250,0.45)]",
      count: "text-violet-700/80 dark:text-violet-300/70",
    },
    items: [
      { name: "User Flows", Icon: LuWorkflow },
      { name: "Personas", Icon: LuUsers },
      { name: "Information Architecture", Icon: LuNetwork },
      { name: "Competitive Analysis", Icon: LuSearch },
      { name: "Journey Maps", Icon: LuMap },
      { name: "Wireframing", Icon: LuLayoutTemplate },
      { name: "Usability Testing", Icon: LuMousePointerClick },
    ],
  },
  {
    id: "ui",
    accent: {
      frameBorder:
        "border-sky-400/45 dark:border-cyan-400/25 hover:border-sky-500/65 dark:hover:border-cyan-400/45",
      badge:
        "bg-sky-100 text-sky-700 border-sky-300 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30",
      handle: "border-sky-500/60 dark:border-cyan-400/60",
      iconBg:
        "bg-sky-100 text-sky-700 border-sky-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-400/20",
      chipHover:
        "hover:border-sky-400/60 dark:hover:border-cyan-400/50 hover:shadow-[0_6px_20px_-6px_rgba(14,165,233,0.3)] dark:hover:shadow-[0_0_22px_-6px_rgba(34,211,238,0.45)]",
      count: "text-sky-700/80 dark:text-cyan-300/70",
    },
    items: [
      { name: "Design Systems", Icon: LuLayers },
      { name: "Dashboards & ERP", Icon: LuLayoutDashboard },
      { name: "Arabic & RTL", Icon: LuLanguages },
      { name: "Light & Dark Mode", Icon: LuSunMoon },
      { name: "Prototyping", Icon: LuPlay },
      { name: "Auto Layout & Variants", Icon: LuColumns3 },
      { name: "Developer Handoff", Icon: LuCode },
    ],
  },
  {
    id: "frontend",
    accent: {
      frameBorder:
        "border-blue-400/45 dark:border-blue-400/25 hover:border-blue-500/65 dark:hover:border-blue-400/45",
      badge:
        "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/30",
      handle: "border-blue-500/60 dark:border-blue-400/60",
      iconBg:
        "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-400/20",
      chipHover:
        "hover:border-blue-400/60 dark:hover:border-blue-400/50 hover:shadow-[0_6px_20px_-6px_rgba(59,130,246,0.3)] dark:hover:shadow-[0_0_22px_-6px_rgba(96,165,250,0.45)]",
      count: "text-blue-700/80 dark:text-blue-300/70",
    },
    items: [
      { name: "HTML5", img: "/image/skill-icons--html.svg" },
      { name: "CSS3", img: "/image/devicon--css3.svg" },
      { name: "JavaScript", img: "/image/vscode-icons--file-type-js-official.svg" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "React", img: "/image/devicon--react.svg" },
      {
        name: "Next.js",
        img: "/image/devicon--nextjs.svg",
        iconClass: "rounded-full ring-1 ring-slate-300 dark:ring-white/25",
      },
      { name: "Tailwind CSS", img: "/image/devicon--tailwindcss.svg" },
      {
        name: "Framer Motion",
        Icon: SiFramer,
        colorClass: "text-slate-800 dark:text-slate-200",
      },
      { name: "SASS", img: "/image/material-icon-theme--sass.svg" },
      { name: "Bootstrap", img: "/image/devicon--bootstrap.svg" },
      {
        name: "Git & GitHub",
        Icon: SiGithub,
        colorClass: "text-slate-800 dark:text-slate-200",
      },
    ],
  },
  {
    id: "tools",
    accent: {
      frameBorder:
        "border-emerald-400/45 dark:border-emerald-400/25 hover:border-emerald-500/65 dark:hover:border-emerald-400/45",
      badge:
        "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
      handle: "border-emerald-500/60 dark:border-emerald-400/60",
      iconBg:
        "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/20",
      chipHover:
        "hover:border-emerald-400/60 dark:hover:border-emerald-400/45 hover:shadow-[0_6px_20px_-6px_rgba(16,185,129,0.28)] dark:hover:shadow-[0_0_22px_-6px_rgba(52,211,153,0.4)]",
      count: "text-emerald-700/80 dark:text-emerald-300/70",
    },
    items: [
      { name: "Figma", img: "/image/logos--figma.svg" },
      { name: "FigJam", Icon: SiFigma, color: "#A259FF" },
      {
        name: "Framer",
        Icon: SiFramer,
        colorClass: "text-slate-900 dark:text-white",
      },
      {
        name: "Mobbin",
        img: "/image/mobbin.svg",
        iconClass: "rounded-[4px] ring-1 ring-slate-300 dark:ring-white/15",
      },
      {
        name: "Miro",
        img: "/image/logos--miro-icon.svg",
        iconClass: "rounded-md",
      },
      {
        name: "Notion",
        Icon: SiNotion,
        colorClass: "text-slate-900 dark:text-white",
      },
      {
        name: "Antigravity",
        img: "/image/antigravity.svg",
        iconClass: "rounded-full",
      },
      { name: "Lovable AI", img: "/image/lovable.svg" },
      { name: "Claude", img: "/image/claude.png" },
      { name: "Google Stitch", Icon: SiGoogle, color: "#4285F4" },
      { name: "Figma Make", img: "/image/figma-make.png", iconClass: "rounded-md" },
      { name: "Brono AI", img: "/image/brono-ai.png" },
    ],
  },
];

function SkillChip({ item, accent, index, isSelected, onSelect }) {
  const Icon = item.Icon;

  return (
    <motion.button
      type="button"
      data-cursor-label={item.name}
      onClick={() => onSelect(item.name)}
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.25) }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative flex items-center gap-2.5 sm:gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white dark:bg-[#0c132a]/90 border shadow-xs dark:shadow-none backdrop-blur-md transition-all duration-300 cursor-pointer ${
        isSelected
          ? "border-[#0D99FF] ring-2 ring-[#0D99FF]/25 shadow-[0_0_18px_-4px_rgba(13,153,255,0.45)]"
          : `border-slate-200 dark:border-white/10 ${accent.chipHover}`
      }`}
    >
      {isSelected && (
        <>
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
        </>
      )}
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          item.img
            ? "bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10"
            : accent.iconBg
        }`}
      >
        {item.img ? (
          <Image
            src={item.img}
            alt={item.name}
            width={20}
            height={20}
            className={`w-5 h-5 object-contain ${item.iconClass ?? ""}`}
          />
        ) : (
          <Icon
            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${item.colorClass ?? ""}`}
            style={item.color ? { color: item.color } : undefined}
          />
        )}
      </div>

      <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white transition-colors whitespace-nowrap">
        {item.name}
      </span>
    </motion.button>
  );
}

function FigmaSectionFrame({
  section,
  sectionText,
  itemsLabel,
  selectedSkill,
  onSelectSkill,
}) {
  const handlePos = [
    "-top-1 -left-1",
    "-top-1 -right-1",
    "-bottom-1 -left-1",
    "-bottom-1 -right-1",
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl border border-dashed ${section.accent.frameBorder} bg-white/60 dark:bg-[#060b1d]/70 p-4 pt-6 sm:p-6 sm:pt-7 transition-colors duration-300`}
    >
      {/* Figma frame corner selection handles */}
      {handlePos.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`absolute ${pos} w-2 h-2 bg-[#F8FAFC] dark:bg-[#050a1b] border ${section.accent.handle} rounded-[2px] pointer-events-none`}
        />
      ))}

      {/* Floating section label on the dashed border */}
      <div className="absolute -top-3.5 start-4 sm:start-6 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide border backdrop-blur-md ${section.accent.badge}`}
        >
          <span>{sectionText.label}</span>
          <span className="opacity-70 font-normal hidden sm:inline">
            · {sectionText.subtitle}
          </span>
        </span>
      </div>

      {/* Item count pill on opposite side */}
      <span
        className={`absolute -top-3 end-4 sm:end-6 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white dark:bg-[#060b1d] border border-slate-200 dark:border-white/10 ${section.accent.count}`}
      >
        {section.items.length} {itemsLabel}
      </span>

      {/* Chips flex flow */}
      <div className="flex flex-wrap gap-2.5 sm:gap-3" dir="ltr">
        {section.items.map((item, idx) => (
          <SkillChip
            key={item.name}
            item={item}
            accent={section.accent}
            index={idx}
            isSelected={selectedSkill === item.name}
            onSelect={onSelectSkill}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const { t, isDark, isAr } = useApp();
  const VaultArrow = isAr ? LuArrowLeft : LuArrowRight;

  const handleSelectSkill = (name) => {
    setSelectedSkill((prev) => (prev === name ? null : name));
  };

  const filterTabs = [
    { id: "all", label: t.skills.allTab },
    ...SKILL_SECTIONS.map((section) => ({
      id: section.id,
      label: t.skills.sections[section.id].label,
    })),
  ];

  const visibleSections =
    activeTab === "all"
      ? SKILL_SECTIONS
      : SKILL_SECTIONS.filter((section) => section.id === activeTab);

  const totalSkills = visibleSections.reduce(
    (sum, section) => sum + section.items.length,
    0
  );

  return (
    <div className="mt-8 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto">
      {/* Figma Canvas Window */}
      <div className="relative rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-cyan-500/20 bg-[#F8FAFC] dark:bg-[#050a1b]/95 shadow-lg dark:shadow-[0_0_50px_-15px_rgba(6,182,212,0.22)] overflow-hidden transition-colors duration-300">
        {/* Top Window Chrome Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 bg-white/95 dark:bg-[#0a1026]/95 border-b border-slate-200 dark:border-white/10 backdrop-blur-md">
          {/* Window Dots & File Name */}
          <div className="flex items-center justify-between lg:justify-start gap-3">
            <div className="flex items-center gap-3" dir="ltr">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90" />
              </div>

              <div
                className="h-4 w-px bg-slate-200 dark:bg-white/10"
                aria-hidden="true"
              />

              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200">
                <LuFrame className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                <span className="font-semibold">skills.fig</span>
              </div>
            </div>

            <span className="lg:hidden text-[11px] font-mono text-sky-700 dark:text-cyan-400/80 bg-sky-50 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/20 px-2 py-0.5 rounded-full">
              {totalSkills} {t.skills.itemsLabel}
            </span>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-sky-700 dark:text-white font-semibold"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsActiveTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-sky-100 dark:bg-gradient-to-r dark:from-cyan-500/25 dark:to-blue-500/25 border border-sky-300 dark:border-cyan-400/40"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}

            <span className="hidden lg:inline-flex items-center ms-2 text-[11px] font-mono text-sky-700 dark:text-cyan-400/80 bg-sky-50 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/20 px-2.5 py-1 rounded-full">
              {totalSkills} {t.skills.itemsLabel}
            </span>
          </div>
        </div>

        {/* Dotted Figma Canvas Body */}
        <div
          className="relative p-4 py-7 sm:p-8 sm:py-10 space-y-8 sm:space-y-9"
          style={{
            backgroundImage: isDark
              ? "radial-gradient(rgba(56, 189, 248, 0.14) 1px, transparent 1px)"
              : "radial-gradient(rgba(15, 23, 42, 0.1) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          {/* Ambient background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 w-72 h-72 rounded-full bg-sky-400/10 dark:bg-cyan-500/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -start-24 w-72 h-72 rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-3xl"
          />

          <AnimatePresence mode="popLayout">
            {visibleSections.map((section) => (
              <FigmaSectionFrame
                key={section.id}
                section={section}
                sectionText={t.skills.sections[section.id]}
                itemsLabel={t.skills.itemsLabel}
                selectedSkill={selectedSkill}
                onSelectSkill={handleSelectSkill}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Vault Link Bar */}
        <div className="px-4 py-3.5 sm:px-6 bg-white/90 dark:bg-[#0a1026]/95 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <LuSparkles className="w-4 h-4 text-[#0D99FF] shrink-0" />
            <span>
              {isAr
                ? "عايز تشوف روابط مواقع الـ UI Components وأدوات الـ Vibe Coding؟"
                : "Looking for UI component libraries & Vibe Coding tools?"}
            </span>
          </div>
          <Link
            href="/vault"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0D99FF] hover:bg-sky-600 text-white text-xs font-semibold transition shadow-sm"
          >
            <span>{t.skills.vaultCta}</span>
            <VaultArrow className="w-3.5 h-3.5" />
          </Link>
          </div>
      </div>
    </div>
  );
}
