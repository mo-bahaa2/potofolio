"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LuFigma,
  LuCode,
  LuLayers,
  LuArrowRight,
  LuArrowLeft,
  LuSparkles,
  LuRocket,
} from "react-icons/lu";
import { useApp } from "../../context/AppContext";

function FigmaDesignPreview() {
  return (
    <div
      dir="ltr"
      className="relative rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#080d20] p-3.5 sm:p-4 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      {/* Top Figma Frame Label */}
      <div className="flex items-center justify-between mb-2.5 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-semibold">
          <span className="text-violet-500">#</span> Hero_System.fig
        </span>
        <span className="px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-400/30 text-[10px]">
          Auto Layout · 16px
        </span>
      </div>

      {/* Selected Figma Frame */}
      <div className="relative rounded-xl border border-[#0D99FF]/70 bg-white dark:bg-[#0f1630] p-3 shadow-sm">
        {/* 4 Selection Corner Handles */}
        <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
        <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
        <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />

        <div className="flex items-center justify-between gap-3">
          {/* Mini Wireframe Card */}
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-24 rounded-full bg-slate-200 dark:bg-white/15" />
            <div className="h-2 w-32 rounded-full bg-slate-100 dark:bg-white/10" />
            <div className="flex items-center gap-1.5 pt-1">
              <span className="h-5 px-2 rounded-md bg-[#0D99FF] text-[10px] font-semibold text-white flex items-center">
                Primary
              </span>
              <span className="h-5 px-2 rounded-md border border-slate-200 dark:border-white/15 text-[10px] text-slate-600 dark:text-slate-300 flex items-center">
                RTL
              </span>
            </div>
          </div>

          {/* Color Tokens Swatch */}
          <div className="flex flex-col gap-1.5 items-end shrink-0">
            <div className="flex items-center gap-1">
              <span className="w-3.5 h-3.5 rounded-full bg-[#0D99FF] ring-2 ring-white dark:ring-[#0f1630]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#A259FF] ring-2 ring-white dark:ring-[#0f1630]" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#06B6D4] ring-2 ring-white dark:ring-[#0f1630]" />
            </div>
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-400">
              Tokens · v2.4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DevModePreview() {
  return (
    <div
      dir="ltr"
      className="relative rounded-2xl border border-slate-200 dark:border-white/10 bg-[#0f172a] dark:bg-[#070c1c] p-3.5 sm:p-4 overflow-hidden text-slate-200"
    >
      {/* Code / Dev Mode Header */}
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-white/10 text-[11px] font-mono">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-slate-300">ProductUI.tsx</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 text-[10px]">
          &lt;/&gt; Dev Mode
        </span>
      </div>

      {/* Clean Syntax Snippet */}
      <div className="font-mono text-[11px] sm:text-xs leading-relaxed space-y-1">
        <div className="flex gap-3">
          <span className="text-slate-500 select-none">01</span>
          <span>
            <span className="text-violet-400">export const</span>{" "}
            <span className="text-cyan-300">Experience</span>{" "}
            <span className="text-slate-400">= () =&gt; (</span>
          </span>
        </div>
        <div className="flex gap-3">
          <span className="text-slate-500 select-none">02</span>
          <span className="ps-3">
            <span className="text-sky-400">&lt;MotionShell</span>{" "}
            <span className="text-emerald-300">rtl</span>{" "}
            <span className="text-emerald-300">responsive</span>{" "}
            <span className="text-amber-300">fps</span>
            <span className="text-slate-400">=</span>
            <span className="text-cyan-300">&#123;60&#125;</span>{" "}
            <span className="text-sky-400">/&gt;</span>
          </span>
        </div>
        <div className="flex gap-3">
          <span className="text-slate-500 select-none">03</span>
          <span className="text-slate-400">);</span>
        </div>
      </div>
    </div>
  );
}

function ProcessStations({ label, stations, tone = "violet", isAr = false }) {
  const [selectedStep, setSelectedStep] = useState(null);
  const styles =
    tone === "violet"
      ? {
          line: "border-violet-300/80 dark:border-violet-400/30",
          node: "bg-violet-600 text-white dark:bg-violet-500/20 dark:text-violet-300 dark:border dark:border-violet-400/50",
          card: "bg-[#F8FAFC] dark:bg-[#080d20]/85 border-slate-200 dark:border-white/10 hover:border-violet-400/60 dark:hover:border-violet-400/40",
          chip: "bg-violet-100/80 text-violet-800 border-violet-200/80 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-400/20",
        }
      : {
          line: "border-sky-300/80 dark:border-cyan-400/30",
          node: "bg-sky-600 text-white dark:bg-cyan-500/20 dark:text-cyan-300 dark:border dark:border-cyan-400/50",
          card: "bg-[#F8FAFC] dark:bg-[#080d20]/85 border-slate-200 dark:border-white/10 hover:border-sky-400/60 dark:hover:border-cyan-400/40",
          chip: "bg-sky-100/80 text-sky-800 border-sky-200/80 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-400/20",
        };

  return (
    <div className="space-y-2.5 pt-1">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <span>{label}</span>
        <span dir="ltr">{isAr ? "04 ← 01" : "01 → 04"}</span>
      </div>

      <div className={`relative border-s-2 border-dashed ${styles.line} ms-3 ps-4 space-y-2.5`}>
        {stations.map((station) => {
          const isSelected = selectedStep === station.step;
          return (
            <div
              key={station.step}
              onClick={() =>
                setSelectedStep((prev) =>
                  prev === station.step ? null : station.step
                )
              }
              className={`relative rounded-xl border p-3 transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                isSelected
                  ? "border-[#0D99FF] ring-2 ring-[#0D99FF]/20 bg-white dark:bg-[#0b132b]"
                  : styles.card
              }`}
            >
              {isSelected && (
                <>
                  <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
                  <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-[#080d20] border border-[#0D99FF] rounded-[1px]" />
                </>
              )}
              {/* Connected Node Badge on the dashed Figma flow line */}
              <span
                className={`absolute -start-[29px] top-3 w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center shadow-xs ${styles.node}`}
              >
                {station.step}
              </span>

              <div className="flex flex-col gap-1">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {station.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {station.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {station.chips.map((chip) => (
                    <span
                      key={chip}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-medium border ${styles.chip}`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Services() {
  const { t, isAr } = useApp();
  const ArrowIcon = isAr ? LuArrowLeft : LuArrowRight;

  const uiuxService = t.services.items.find((s) => s.id === 1);
  const devService = t.services.items.find((s) => s.id === 2);
  const freelanceService = t.services.items.find((s) => s.id === 4);

  return (
    <section
      id="services"
      className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] py-16 px-4 transition-colors duration-300"
    >
      {/* Page Title */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-transparent pb-8 bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.25)] dark:drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
      >
        {t.services.title}
        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-2/3 h-8 rounded-full blur-2xl bg-sky-400/20 dark:bg-cyan-400/20" />
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-gray-300 max-w-2xl mx-auto mb-14 text-sm sm:text-base leading-relaxed"
      >
        {t.services.subtitle}
      </motion.p>

      {/* 2 + 1 Asymmetric Figma × Dev Bento Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* CARD 1: UI/UX DESIGN (Figma Style) */}
        <motion.div
          data-cursor-label={uiuxService.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="group relative bg-white dark:bg-[#0c1228] rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-violet-400/20 shadow-sm dark:shadow-none hover:border-violet-400 dark:hover:border-violet-400/50 hover:shadow-[0_14px_35px_-10px_rgba(139,92,246,0.2)] transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden"
        >
          <div className="space-y-5">
            {/* Header Row */}
            <div className="flex items-center justify-between gap-3">
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-violet-100 text-violet-700 border border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30"
              >
                <LuFigma className="w-3.5 h-3.5" />
                {uiuxService.badge}
              </span>
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-400/25 flex items-center justify-center text-violet-600 dark:text-violet-300">
                <LuLayers className="w-5 h-5" />
              </div>
            </div>

            {/* Mini Figma Visual */}
            <FigmaDesignPreview />

            {/* Title & Description */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                {uiuxService.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {uiuxService.description}
              </p>
            </div>

            {/* Figma Flow Stations */}
            <ProcessStations
              label={uiuxService.stationsLabel}
              stations={uiuxService.stations}
              tone="violet"
              isAr={isAr}
            />
          </div>

          <Link
            href={`/contact?service=${uiuxService.serviceKey}`}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#EAF0F8] dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-400/30 font-semibold py-3 px-4 rounded-xl hover:bg-violet-600 hover:text-white dark:hover:bg-violet-500 dark:hover:text-white transition-all duration-300"
          >
            <span>{uiuxService.cta}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* CARD 2: FRONT-END DEVELOPMENT (Dev Mode Style) */}
        <motion.div
          data-cursor-label={devService.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group relative bg-white dark:bg-[#0c1228] rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-cyan-400/20 shadow-sm dark:shadow-none hover:border-sky-400 dark:hover:border-cyan-400/50 hover:shadow-[0_14px_35px_-10px_rgba(6,182,212,0.22)] transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden"
        >
          <div className="space-y-5">
            {/* Header Row */}
            <div className="flex items-center justify-between gap-3">
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-100 text-sky-700 border border-sky-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30"
              >
                <LuCode className="w-3.5 h-3.5" />
                {devService.badge}
              </span>
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-400/25 flex items-center justify-center text-sky-600 dark:text-cyan-300">
                <LuCode className="w-5 h-5" />
              </div>
            </div>

            {/* Mini Dev Mode Code Visual */}
            <DevModePreview />

            {/* Title & Description */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-cyan-300 transition-colors">
                {devService.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {devService.description}
              </p>
            </div>

            {/* Dev Execution Milestones */}
            <ProcessStations
              label={devService.stationsLabel}
              stations={devService.stations}
              tone="cyan"
              isAr={isAr}
            />
          </div>

          <Link
            href={`/contact?service=${devService.serviceKey}`}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#EAF0F8] dark:bg-cyan-500/10 text-sky-700 dark:text-cyan-300 border border-sky-200 dark:border-cyan-400/30 font-semibold py-3 px-4 rounded-xl hover:bg-sky-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-white transition-all duration-300"
          >
            <span>{devService.cta}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* CARD 3: FULL-WIDTH END-TO-END FREELANCE BRIDGE */}
        <motion.div
          data-cursor-label={freelanceService.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-2 group relative bg-white dark:bg-[#0c1228] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-emerald-400/20 shadow-sm dark:shadow-none hover:border-emerald-400 dark:hover:border-emerald-400/45 hover:shadow-[0_14px_35px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 overflow-hidden"
        >
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 end-0 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Info Column */}
            <div className="lg:w-5/12 space-y-4">
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30"
              >
                <LuSparkles className="w-3.5 h-3.5" />
                {freelanceService.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                {freelanceService.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {freelanceService.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1" dir="ltr">
                {freelanceService.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#EAF0F8] dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 4-Step Figma -> Code Pipeline Visual */}
            <div className="lg:w-7/12 flex flex-col gap-5">
              <div className="relative rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#070c1d]/80 p-4 sm:p-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {freelanceService.pipeline.map((node, idx) => (
                    <div
                      key={node.step}
                      className="relative rounded-xl bg-white dark:bg-[#101734] border border-slate-200 dark:border-white/10 p-3 flex flex-col gap-1 shadow-xs dark:shadow-none"
                    >
                      <span
                        dir="ltr"
                        className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400"
                      >
                        {node.step}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {node.label}
                      </span>
                      <span
                        dir="ltr"
                        className="text-[11px] font-mono text-slate-500 dark:text-slate-400"
                      >
                        {node.sub}
                      </span>
                      {idx < freelanceService.pipeline.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-1/2 -end-2.5 w-2 h-0.5 bg-emerald-400/60"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Link
                  href={`/contact?service=${freelanceService.serviceKey}`}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 dark:from-cyan-500 dark:to-emerald-500 dark:hover:from-cyan-400 dark:hover:to-emerald-400 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all duration-300"
                >
                  <LuRocket className="w-4 h-4" />
                  <span>{freelanceService.cta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
