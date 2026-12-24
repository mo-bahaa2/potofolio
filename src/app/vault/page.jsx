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
  LuSend,
} from "react-icons/lu";
import { SiGoogle } from "react-icons/si";
import { VAULT_RESOURCES } from "../../data/vaultResources";
import { useApp } from "../../context/AppContext";
import FigJamSubmitButton from "../../components/FigJamSubmitButton";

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
const INITIAL_VISIBLE = 6; // 2 rows on 3-column desktop grid

export default function VaultPage() {
  const { t, isAr, isDark } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [savedIds, setSavedIds] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [expandedSetupIds, setExpandedSetupIds] = useState([]);

  // Tool Suggestion form state
  const [suggestSubmitted, setSuggestSubmitted] = useState(false);
  const [suggestSubmitting, setSuggestSubmitting] = useState(false);
  const [suggestError, setSuggestError] = useState("");
  const [suggestName, setSuggestName] = useState("");
  const [suggestUrl, setSuggestUrl] = useState("");
  const [suggestType, setSuggestType] = useState("");
  const [suggestNote, setSuggestNote] = useState("");
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);

  const handleSuggestSubmit = async (e) => {
    e.preventDefault();
    setSuggestError("");

    if (!suggestType) {
      setSuggestError(
        isAr ? "من فضلك اختر نوع الأداة الأول." : "Please select a tool category."
      );
      return;
    }

    setSuggestSubmitting(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://train-bice-nine.vercel.app";
      const res = await fetch(`${apiBase}/api/suggestions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contributor_name: suggestName.trim(),
          tool_url: suggestUrl.trim(),
          tool_category: suggestType,
          tool_note: suggestNote.trim() || null,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Request failed");
      }

      setSuggestSubmitted(true);
      setSuggestName("");
      setSuggestUrl("");
      setSuggestType("");
      setSuggestNote("");
    } catch (err) {
      setSuggestError(
        isAr
          ? `حصلت مشكلة أثناء الإرسال: ${err.message}`
          : `Failed to submit suggestion: ${err.message}`
      );
    } finally {
      setSuggestSubmitting(false);
    }
  };

  useEffect(() => {
    setShowAll(false);
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    if (suggestSubmitted) {
      const timer = setTimeout(() => setSuggestSubmitted(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [suggestSubmitted]);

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

  const visibleResources = showAll
    ? filteredResources
    : filteredResources.slice(0, INITIAL_VISIBLE);
  const hiddenCount = Math.max(0, filteredResources.length - INITIAL_VISIBLE);

  const suggestCategories = [
    { value: "UI Components", label: t.vault.tabs.components },
    { value: "Design to Code", label: t.vault.tabs.designToCode },
    { value: "Vibe Coding & AI", label: t.vault.tabs.vibeCoding },
    { value: "Inspiration & Assets", label: t.vault.tabs.inspiration },
  ];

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
              {visibleResources.map((item) => {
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

        {/* Show More / Show Less Toggle */}
        {hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-[#0c1228] border border-slate-200 dark:border-cyan-500/30 text-sky-700 dark:text-cyan-300 font-semibold text-sm hover:border-[#0D99FF] hover:shadow-[0_0_24px_-6px_rgba(13,153,255,0.4)] transition-all cursor-pointer active:scale-95"
            >
              <span>
                {showAll ? t.vault.showLess : t.vault.showMore(hiddenCount)}
              </span>
              <LuChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}

        {/* Community Tool Suggestion Section */}
        <section className="mt-16 sm:mt-20">
          {/* Toast Notification */}
          <AnimatePresence>
            {suggestSubmitted && (
              <motion.div
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="fixed top-5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-xl z-50 flex items-center gap-3"
              >
                <span className="text-lg">✅</span>
                <span className="text-sm font-medium">
                  {t.vault.suggest.toastSuccess}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative rounded-3xl border border-dashed border-sky-400/50 dark:border-cyan-500/30 bg-white/90 dark:bg-[#090f24]/90 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-sm dark:shadow-[0_0_40px_-15px_rgba(6,182,212,0.18)]">
            {/* Figma Corner Selection Handles */}
            <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[2px]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[2px]" />
            <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[2px]" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white dark:bg-[#050a1b] border border-[#0D99FF] rounded-[2px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: UX Writing & Contributor Credit Note */}
              <div className="lg:col-span-5 space-y-4">
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-100 text-sky-700 border border-sky-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30"
                >
                  <LuSparkles className="w-3.5 h-3.5" />
                  {t.vault.suggest.badge}
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {t.vault.suggest.titleLead}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-violet-600 dark:from-cyan-400 dark:to-violet-400">
                    {t.vault.suggest.titleHighlight}
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.vault.suggest.subtitle}
                </p>

                <div className="rounded-2xl bg-sky-50 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/25 p-4 text-xs sm:text-sm text-sky-900 dark:text-cyan-100 leading-relaxed">
                  {t.vault.suggest.creditNote}
                </div>
              </div>

              {/* Right: Suggestion Form */}
              <form
                onSubmit={handleSuggestSubmit}
                className="lg:col-span-7 bg-[#F4F7FB] dark:bg-[#0e1530] border border-slate-200 dark:border-white/10 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {t.vault.suggest.nameLabel}
                    </label>
                    <input
                      type="text"
                      name="contributor_name"
                      value={suggestName}
                      onChange={(e) => setSuggestName(e.target.value)}
                      required
                      placeholder={t.vault.suggest.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171f3f] text-slate-900 dark:text-white placeholder:text-slate-400 text-sm outline-none border border-slate-200 dark:border-white/10 focus:border-[#0D99FF] focus:ring-2 focus:ring-[#0D99FF]/20 transition min-h-[44px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {t.vault.suggest.urlLabel}
                    </label>
                    <input
                      type="url"
                      name="tool_url"
                      dir="ltr"
                      value={suggestUrl}
                      onChange={(e) => setSuggestUrl(e.target.value)}
                      required
                      placeholder={t.vault.suggest.urlPlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171f3f] text-slate-900 dark:text-white placeholder:text-slate-400 text-sm outline-none border border-slate-200 dark:border-white/10 focus:border-[#0D99FF] focus:ring-2 focus:ring-[#0D99FF]/20 transition min-h-[44px]"
                    />
                  </div>
                </div>

                {/* Custom Category Dropdown */}
                <div className="space-y-1.5 relative">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t.vault.suggest.typeLabel}
                  </label>
                  <select
                    name="tool_category"
                    value={suggestType}
                    onChange={(e) => setSuggestType(e.target.value)}
                    required
                    className="absolute opacity-0 w-0 h-0 pointer-events-none"
                  >
                    <option value="" disabled>
                      {t.vault.suggest.typePlaceholder}
                    </option>
                    {suggestCategories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>

                  <div
                    onClick={() => setIsSuggestOpen((prev) => !prev)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171f3f] text-sm cursor-pointer border transition flex items-center justify-between min-h-[44px] ${
                      isSuggestOpen
                        ? "border-[#0D99FF] ring-2 ring-[#0D99FF]/20"
                        : "border-slate-200 dark:border-white/10 hover:border-[#0D99FF]/50"
                    }`}
                  >
                    <span
                      className={
                        suggestType === ""
                          ? "text-slate-400"
                          : "text-slate-900 dark:text-white font-medium"
                      }
                    >
                      {suggestType === ""
                        ? t.vault.suggest.typePlaceholder
                        : suggestCategories.find((c) => c.value === suggestType)
                            ?.label}
                    </span>
                    <LuChevronDown
                      className={`w-4 h-4 text-sky-600 dark:text-cyan-400 transition-transform duration-200 ${
                        isSuggestOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  <AnimatePresence>
                    {isSuggestOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute z-40 w-full mt-1.5 bg-white dark:bg-[#171f3f] border border-slate-200 dark:border-cyan-500/30 rounded-xl shadow-xl overflow-hidden"
                      >
                        {suggestCategories.map((cat) => (
                          <div
                            key={cat.value}
                            onClick={() => {
                              setSuggestType(cat.value);
                              setIsSuggestOpen(false);
                            }}
                            className="px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-cyan-500/15 hover:text-sky-700 dark:hover:text-cyan-300 cursor-pointer transition-colors border-b border-slate-100 dark:border-white/5 last:border-b-0"
                          >
                            {cat.label}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t.vault.suggest.noteLabel}
                  </label>
                  <textarea
                    name="tool_note"
                    rows={2}
                    value={suggestNote}
                    onChange={(e) => setSuggestNote(e.target.value)}
                    placeholder={t.vault.suggest.notePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171f3f] text-slate-900 dark:text-white placeholder:text-slate-400 text-sm outline-none border border-slate-200 dark:border-white/10 focus:border-[#0D99FF] focus:ring-2 focus:ring-[#0D99FF]/20 transition resize-none"
                  />
                </div>

                {suggestError && (
                  <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3 py-2">
                    {suggestError}
                  </p>
                )}

                <FigJamSubmitButton
                  label={t.vault.suggest.submit}
                  sendingLabel={
                    isAr ? "جاري إرسال الاقتراح" : "Sending to Vault"
                  }
                  sentLabel={isAr ? "تم الإرسال بنجاح!" : "Sent to Vault!"}
                  submitting={suggestSubmitting}
                  submitted={suggestSubmitted}
                  isAr={isAr}
                />
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
