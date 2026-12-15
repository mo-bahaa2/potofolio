"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuBookmark,
  LuCheck,
  LuCopy,
  LuExternalLink,
  LuSearch,
  LuX,
  LuSparkles,
  LuCode,
  LuWandSparkles,
  LuLayers,
  LuZap,
  LuLayoutGrid,
  LuLayoutTemplate,
  LuTerminal,
  LuNetwork,
  LuCpu,
  LuCompass,
  LuPalette,
  LuFrame,
  LuChevronDown,
  LuPlug,
} from "react-icons/lu";
import { SiGoogle } from "react-icons/si";
import { VAULT_RESOURCES } from "../../data/vaultResources";
import { useApp } from "../../context/AppContext";

const ICON_MAP = {
  code: { Icon: LuCode, color: "text-sky-600 dark:text-cyan-400" },
  sparkles: { Icon: LuSparkles, color: "text-violet-600 dark:text-violet-400" },
  wand: { Icon: LuWandSparkles, color: "text-purple-600 dark:text-purple-400" },
  layers: { Icon: LuLayers, color: "text-sky-600 dark:text-cyan-400" },
  zap: { Icon: LuZap, color: "text-amber-600 dark:text-amber-400" },
  grid: { Icon: LuLayoutGrid, color: "text-emerald-600 dark:text-emerald-400" },
  layout: { Icon: LuLayoutTemplate, color: "text-blue-600 dark:text-blue-400" },
  terminal: { Icon: LuTerminal, color: "text-emerald-600 dark:text-emerald-400" },
  network: { Icon: LuNetwork, color: "text-violet-600 dark:text-violet-400" },
  cpu: { Icon: LuCpu, color: "text-violet-600 dark:text-violet-400" },
  compass: { Icon: LuCompass, color: "text-amber-600 dark:text-amber-400" },
  palette: { Icon: LuPalette, color: "text-pink-600 dark:text-pink-400" },
  frame: { Icon: LuFrame, color: "text-amber-600 dark:text-amber-400" },
  google: { Icon: SiGoogle, color: "text-[#4285F4]" },
};

const TONE_BADGES = {
  cyan: "bg-sky-100 text-sky-700 border-sky-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30",
  violet:
    "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30",
  emerald:
    "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
  amber:
    "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
};

const SAVED_STORAGE_KEY = "portfolio_vault_saved";

export default function VaultPage() {
  const { t, isAr, isDark } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [expandedSetupIds, setExpandedSetupIds] = useState([]);

  const toggleSetup = (id) => {
    setExpandedSetupIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed);
      }
    } catch {}
  }, []);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCopy = async (id, url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
    } catch {}
  };

  const tabs = [
    { id: "all", label: t.vault.tabs.all, count: VAULT_RESOURCES.length },
    {
      id: "components",
      label: t.vault.tabs.components,
      count: VAULT_RESOURCES.filter((r) => r.category === "components").length,
    },
    {
      id: "designToCode",
      label: t.vault.tabs.designToCode,
      count: VAULT_RESOURCES.filter((r) => r.category === "designToCode").length,
    },
    {
      id: "vibeCoding",
      label: t.vault.tabs.vibeCoding,
      count: VAULT_RESOURCES.filter((r) => r.category === "vibeCoding").length,
    },
    {
      id: "inspiration",
      label: t.vault.tabs.inspiration,
      count: VAULT_RESOURCES.filter((r) => r.category === "inspiration").length,
    },
    {
      id: "saved",
      label: `★ ${t.vault.tabs.saved}`,
      count: savedIds.length,
    },
  ];

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VAULT_RESOURCES.filter((item) => {
      if (activeCategory === "saved") {
        if (!savedIds.includes(item.id)) return false;
      } else if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        item.name,
        item.descAr,
        item.descEn,
        item.badge,
        item.hasMcp ? "mcp" : "",
        item.isNew ? "new جديد" : "",
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery, savedIds]);

  return (
    <div
      className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] py-12 sm:py-16 px-4 sm:px-6 md:px-10 transition-colors duration-300"
      style={{
        backgroundImage: isDark
          ? "radial-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0c1228] border border-slate-200 dark:border-cyan-500/25 text-xs font-mono text-sky-700 dark:text-cyan-300 shadow-xs mb-4">
            <LuFrame className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
            <span>{t.vault.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            {t.vault.titleLead}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-violet-600 dark:from-cyan-400 dark:to-violet-400">
              {t.vault.titleHighlight}
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {t.vault.subtitle}
          </p>
        </motion.div>

        {/* Sticky Search & Filter Bar */}
        <div className="sticky top-[62px] md:top-[66px] z-30 mb-8 rounded-2xl bg-white/90 dark:bg-[#090f24]/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-md dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] p-3 sm:p-4 space-y-3">
          {/* Search + Count Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <LuSearch className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.vault.searchPlaceholder}
                className="w-full ps-10 pe-9 py-2.5 rounded-xl bg-[#F4F7FB] dark:bg-[#111833] text-slate-900 dark:text-white placeholder:text-slate-400 text-sm outline-none border border-slate-200 dark:border-white/10 focus:border-[#0D99FF] focus:ring-2 focus:ring-[#0D99FF]/20 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t.vault.clearSearch}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 w-6 h-6 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-white/20 cursor-pointer"
                >
                  <LuX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <span className="hidden sm:inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs font-mono bg-[#EAF0F8] dark:bg-white/5 text-sky-700 dark:text-cyan-300 border border-slate-200 dark:border-white/10 shrink-0">
              {t.vault.itemsCount(filteredResources.length)}
            </span>
          </div>

          {/* Filter Pills: Horizontal Scroll on Mobile, Wrap on Desktop */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar md:flex-wrap pb-0.5">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "text-white bg-[#0D99FF] shadow-[0_4px_14px_rgba(13,153,255,0.35)]"
                      : "bg-[#F4F7FB] dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-sky-400/50"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid or Empty State */}
        {filteredResources.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 px-4 rounded-3xl bg-white dark:bg-[#0c1228] border border-dashed border-slate-300 dark:border-white/15"
          >
            <p className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {t.vault.emptyTitle}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              {t.vault.emptyBody}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#0D99FF] hover:bg-sky-600 text-white text-sm font-semibold transition cursor-pointer"
            >
              {t.vault.resetFilters}
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredResources.map((item) => {
                const isSaved = savedIds.includes(item.id);
                const isCopied = copiedId === item.id;
                const isSelected = selectedId === item.id;
                const isSetupOpen = expandedSetupIds.includes(item.id);
                const setupSteps = isAr ? item.setupAr : item.setupEn;
                const iconEntry = ICON_MAP[item.iconType] || ICON_MAP.code;
                const IconComponent = iconEntry.Icon;

                return (
                  <motion.div
                    key={item.id}
                    data-cursor-label={item.name}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    onClick={() =>
                      setSelectedId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className={`group relative rounded-2xl bg-white dark:bg-[#0c1228]/95 border p-5 flex flex-col justify-between gap-4 transition-all duration-200 ${
                      isSelected
                        ? "border-[#0D99FF] ring-2 ring-[#0D99FF]/20 shadow-[0_0_24px_-6px_rgba(13,153,255,0.4)]"
                        : "border-slate-200 dark:border-white/10 hover:border-[#0D99FF]/60 dark:hover:border-cyan-400/45 shadow-sm dark:shadow-none hover:shadow-lg"
                    }`}
                  >
                    {/* Figma Selection Corner Handles on Active Card */}
                    {isSelected && (
                      <>
                        <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
                        <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
                        <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[1px]" />
                      </>
                    )}

                    {/* Top Row: Icon + Name + Badge + Bookmark */}
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-[#F4F7FB] dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                            {item.img ? (
                              <Image
                                src={item.img}
                                alt={item.name}
                                width={24}
                                height={24}
                                className={`w-6 h-6 object-contain ${
                                  item.iconClass ?? ""
                                }`}
                              />
                            ) : (
                              <IconComponent
                                className={`w-5 h-5 ${iconEntry.color}`}
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                              {item.name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5" dir="ltr">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${
                                  TONE_BADGES[item.badgeTone] || TONE_BADGES.cyan
                                }`}
                              >
                                {item.badge}
                              </span>
                              {item.hasMcp && (
                                <span
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-indigo-100 text-indigo-700 border border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-400/40"
                                  title={t.vault.mcpBadge}
                                >
                                  <LuPlug className="w-2.5 h-2.5" />
                                  MCP
                                </span>
                              )}
                              {item.isNew && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-400/40">
                                  NEW
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(item.id);
                          }}
                          aria-label={
                            isSaved
                              ? t.vault.savedTooltip
                              : t.vault.saveTooltip
                          }
                          title={
                            isSaved
                              ? t.vault.savedTooltip
                              : t.vault.saveTooltip
                          }
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isSaved
                              ? "bg-amber-100 border-amber-300 text-amber-600 dark:bg-amber-500/20 dark:border-amber-400/40 dark:text-amber-300"
                              : "bg-[#F4F7FB] dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-amber-500"
                          }`}
                        >
                          <LuBookmark
                            className={`w-4 h-4 ${
                              isSaved ? "fill-current" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {isAr ? item.descAr : item.descEn}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5" dir="ltr">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#EAF0F8] dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Expandable Setup / Download Steps */}
                      {setupSteps && setupSteps.length > 0 && (
                        <div
                          className="pt-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => toggleSetup(item.id)}
                            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F7FB] dark:bg-white/[0.04] hover:bg-[#EAF0F8] dark:hover:bg-white/[0.08] border border-slate-200/80 dark:border-white/10 text-xs font-semibold text-sky-700 dark:text-cyan-300 transition-colors cursor-pointer"
                          >
                            <span>
                              {isSetupOpen
                                ? t.vault.hideGuide
                                : t.vault.setupGuide}
                            </span>
                            <LuChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isSetupOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isSetupOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#070c1d] border border-dashed border-slate-300 dark:border-white/15 space-y-2.5">
                                  {setupSteps.map((step, sIdx) => {
                                    const cmdKey = `${item.id}-cmd-${sIdx}`;
                                    const isCmdCopied = copiedId === cmdKey;
                                    return (
                                      <div key={sIdx} className="space-y-1.5">
                                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                                          {step.text}
                                        </p>
                                        {step.cmd && (
                                          <div
                                            dir="ltr"
                                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-black/60 text-cyan-300 font-mono text-[11px] border border-white/10"
                                          >
                                            <code className="truncate">
                                              {step.cmd}
                                            </code>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                handleCopy(cmdKey, step.cmd)
                                              }
                                              className="shrink-0 p-1 rounded hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
                                              title={t.vault.copyLink}
                                            >
                                              {isCmdCopied ? (
                                                <LuCheck className="w-3.5 h-3.5 text-emerald-400" />
                                              ) : (
                                                <LuCopy className="w-3.5 h-3.5" />
                                              )}
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>

                    {/* Bottom Actions */}
                    <div
                      className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-white/10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#EAF0F8] dark:bg-white/5 hover:bg-[#0D99FF] dark:hover:bg-[#0D99FF] text-slate-800 dark:text-white hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <span>{t.vault.openTool}</span>
                        <LuExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.url)}
                        className={`min-h-[42px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isCopied
                            ? "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/40"
                            : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#0D99FF]/50"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <LuCheck className="w-3.5 h-3.5" />
                            <span>{t.vault.copied}</span>
                          </>
                        ) : (
                          <>
                            <LuCopy className="w-3.5 h-3.5" />
                            <span>{t.vault.copyLink}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
