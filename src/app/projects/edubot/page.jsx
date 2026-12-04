"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useApp } from "../../../context/AppContext";

export default function EdubotProject() {
  const { t, isAr } = useApp();
  const BackArrow = isAr ? FaArrowRight : FaArrowLeft;

  const screens = [
    { src: "/EduBot/DashBoard.png", alt: "Dashboard" },
    { src: "/EduBot/Teachers.png", alt: "Teachers" },
    { src: "/EduBot/AI Bots.png", alt: "AI Bots" },
    { src: "/EduBot/chatBot page.png", alt: "Chatbot Page" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] py-20 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 dark:text-cyan-500 dark:hover:text-cyan-400 mb-8 transition-colors font-semibold"
        >
          <BackArrow />
          <span>{t.projectDetails.backToPortfolio}</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm dark:shadow-none"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center gap-4 mb-8 border-b border-slate-200 dark:border-white/10 pb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
              Edubot
            </h1>
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30 border rounded-full text-sm font-bold">
              {t.projects.typeBadge.freelance}
            </span>
            <span className="px-4 py-1.5 bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30 border rounded-full text-sm font-bold">
              UI/UX
            </span>
            <h2 className="w-full text-xl text-sky-700 dark:text-cyan-400 mt-2 font-medium">
              {t.projectDetails.edubotSubtitle}
            </h2>
          </div>

          {/* Cover Image */}
          <div className="w-full aspect-video md:aspect-[21/9] relative rounded-2xl overflow-hidden mb-12 shadow-[0_0_30px_rgba(6,182,212,0.1)] border border-slate-200 dark:border-white/10">
            <Image
              src="/edubot-cover.png"
              alt="Edubot Cover"
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Case Study Live on Behance */}
          <div className="bg-gradient-to-r from-sky-500/10 via-blue-500/10 to-transparent border-s-4 border-sky-600 dark:border-cyan-400 rounded-e-2xl p-5 sm:p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sky-700 dark:text-cyan-400 font-bold text-lg sm:text-xl mb-1 flex items-center gap-2">
                <span>{t.projectDetails.behanceLiveTitle}</span>
              </h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {t.projectDetails.behanceLiveBody}
              </p>
            </div>
            <a
              href="https://www.behance.net/gallery/258523873/Edu-Bot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white font-semibold text-sm transition-all duration-300 shadow-md hover:scale-105 flex-shrink-0"
            >
              <span>{t.projectDetails.viewOnBehance}</span>
              <span>↗</span>
            </a>
          </div>

          {/* UI Screens Preview */}
          <div className="space-y-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8 border-s-4 border-sky-600 dark:border-cyan-500 ps-4">
              {t.projectDetails.uiScreensPreview}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {screens.map((screen, index) => {
                const isLast = index === screens.length - 1;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative group cursor-pointer"
                  >
                    <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl aspect-[4/3] relative overflow-hidden flex items-center justify-center border border-slate-200 dark:border-white/10 shadow-lg group-hover:border-sky-500 dark:group-hover:border-cyan-500/50 transition-colors">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        className={`object-cover object-top ${
                          isLast
                            ? "blur-sm scale-105"
                            : "group-hover:scale-105 transition-transform duration-500"
                        }`}
                      />

                      {!isLast && (
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                      )}

                      {isLast && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10 transition-colors hover:bg-black/50">
                          <span className="text-5xl font-extrabold text-white drop-shadow-lg mb-2">
                            +40
                          </span>
                          <span className="text-xl font-bold text-cyan-400">
                            {t.projectDetails.moreScreens}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
