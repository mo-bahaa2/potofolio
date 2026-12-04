"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaClock } from "react-icons/fa";
import { useApp } from "../../../context/AppContext";

export default function AmanProject() {
  const { t, isAr } = useApp();
  const BackArrow = isAr ? FaArrowRight : FaArrowLeft;

  const screens = [
    { src: "/AMAN/splash screen.png", alt: "Splash Screen" },
    { src: "/AMAN/home page.png", alt: "Home Page" },
    { src: "/AMAN/Registration-1.png", alt: "Registration" },
    { src: "/AMAN/Report - personal data.png", alt: "Report Screen" },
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
              {isAr ? "أمان (Aman)" : "Aman"}
            </h1>
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30 border rounded-full text-sm font-bold">
              {t.projects.typeBadge.freelance}
            </span>
            <span className="px-4 py-1.5 bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30 border rounded-full text-sm font-bold">
              UI/UX
            </span>
            <h2 className="w-full text-xl text-sky-700 dark:text-cyan-400 mt-2 font-medium">
              {t.projectDetails.amanSubtitle}
            </h2>
          </div>

          {/* Cover Image */}
          <div className="w-full aspect-video md:aspect-[21/9] relative rounded-2xl overflow-hidden mb-12 shadow-[0_0_30px_rgba(6,182,212,0.1)] border border-slate-200 dark:border-white/10">
            <Image
              src="/AMAN.png"
              alt="Aman Cover"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Case Study Notice */}
          <div className="bg-gradient-to-r from-amber-500/10 to-transparent border-s-4 border-amber-500 rounded-e-xl p-6 mb-12 flex items-start gap-4">
            <FaClock className="text-amber-600 dark:text-yellow-400 text-2xl flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-amber-700 dark:text-yellow-400 font-bold text-xl mb-2">
                {t.projectDetails.caseStudyProgressTitle}
              </h3>
              <p className="text-slate-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
                {t.projectDetails.caseStudyProgressBody}
              </p>
            </div>
          </div>

          {/* UI Screens Preview */}
          <div className="space-y-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8 border-s-4 border-sky-600 dark:border-cyan-500 ps-4">
              {t.projectDetails.uiScreensPreview}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl aspect-[9/19] relative overflow-hidden flex items-center justify-center border border-slate-200 dark:border-white/10 shadow-lg group-hover:border-sky-500 dark:group-hover:border-cyan-500/50 transition-colors">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        className={`object-cover ${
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
                            +30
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
