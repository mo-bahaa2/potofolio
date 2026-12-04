"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaLinkedin,
} from "react-icons/fa";
import { useApp } from "../../../context/AppContext";

export default function MustProject() {
  const { t, isAr } = useApp();
  const BackArrow = isAr ? FaArrowRight : FaArrowLeft;

  const screens = [
    {
      src: "/International Student Sector Platform/screencapture-international-student-must-vercel-app-2026-08-11-13_25_07.png",
      alt: "Home Page",
    },
    {
      src: "/International Student Sector Platform/screencapture-international-student-must-vercel-app-academics-2026-08-11-13_29_37.png",
      alt: "Academics Page",
    },
    {
      src: "/International Student Sector Platform/screencapture-international-student-must-vercel-app-activities-2026-08-11-13_27_41.png",
      alt: "Activities Page",
    },
    {
      src: "/International Student Sector Platform/screencapture-international-student-must-vercel-app-facilities-2026-08-11-13_30_56.png",
      alt: "Facilities Page",
    },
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
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t.projectDetails.mustTitle}
            </h1>
            <span className="px-4 py-1.5 bg-amber-100 text-amber-800 border-amber-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30 border rounded-full text-sm font-bold">
              {t.projectDetails.firstPlaceAward}
            </span>
            <span className="px-4 py-1.5 bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30 border rounded-full text-sm font-bold">
              UI/UX &amp; Front-End
            </span>
            <h2 className="w-full text-xl text-sky-700 dark:text-cyan-400 mt-2 font-medium">
              {t.projectDetails.mustSubtitle}
            </h2>
          </div>

          {/* Links / Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="https://international-student-must.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-sky-600/20 dark:shadow-cyan-500/20"
            >
              <FaExternalLinkAlt /> {t.projectDetails.viewLiveWebsite}
            </a>
            <a
              href="https://www.linkedin.com/posts/mohamed-bahaa-salah-b9a914275_must-informationtechnology-uiux-ugcPost-7463694964208689152-HjL2/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEM7rqYBUdWc9g1hjzlG0JPa6QHubYIJww0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-xl font-bold hover:bg-[#005582] transition-colors shadow-lg shadow-[#0077b5]/20"
            >
              <FaLinkedin className="text-xl" />{" "}
              {t.projectDetails.viewLinkedinPost}
            </a>
          </div>

          {/* UI Screens Preview */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-s-4 border-sky-600 dark:border-cyan-500 ps-4">
              {t.projectDetails.fullPageScreenshots}
            </h3>

            <div className="flex flex-col gap-8">
              {screens.map((screen, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-2xl relative overflow-hidden border border-slate-200 dark:border-white/10 shadow-lg"
                >
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
