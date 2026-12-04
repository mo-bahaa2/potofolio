"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Skills from "../_skills/page";
import SelectedWorksAndHonors from "../../components/SelectedWorksAndHonors";
import { useApp } from "../../context/AppContext";

export default function About() {
  const { t, isAr } = useApp();

  return (
    <>
      <div
        id="about"
        className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] py-9 overflow-x-hidden max-w-full transition-colors duration-300"
      >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative text-3xl sm:text-5xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.25)] dark:drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] px-2 py-2"
        >
          {t.about.title}
          <span className="absolute left-1/2 -bottom-4 -translate-x-1/2 w-2/3 h-8 rounded-full blur-2xl bg-sky-400/20 dark:bg-cyan-400/20" />
        </motion.h1>

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mx-auto px-4 py-8 md:p-14 max-w-6xl"
        >
          {/* image */}
          <div className="w-48 sm:w-64 md:w-4/12 flex-shrink-0">
            <Image
              src="/me.png"
              width={800}
              height={800}
              alt="Mohamed Bahaa - UI/UX Designer & Front-End Developer"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* about me */}
          <div className="pt-2 md:pt-0 md:w-7/12">
            <p className="text-slate-600 dark:text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed text-center md:text-start">
              {t.about.bio1}
              <br />
              <br />
              {t.about.bio2}
              <br />
              <br />
              {t.about.bio3}
            </p>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* --- SELECTED WORKS & HONORS (3D FOLDERS + SHOWCASE TABS) --- */}
        {/* ========================================================= */}
        <SelectedWorksAndHonors />

        {/* Experience Section */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative mt-20 text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.25)] dark:drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] py-2"
        >
          {t.about.experienceTitle}
          <span className="absolute left-1/2 -bottom-4 -translate-x-1/2 w-2/3 h-8 rounded-full blur-2xl bg-sky-400/20 dark:bg-cyan-400/20" />
        </motion.h1>

        <div className="max-w-4xl mx-auto px-4 py-8 md:p-10 mt-10 overflow-hidden">
          <div className="relative border-s-4 border-sky-500/40 dark:border-cyan-500/50 ms-3 md:ms-0">
            {t.about.experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: isAr ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="mb-10 ms-8 relative"
              >
                <div className="absolute -start-[46px] top-1.5 w-6 h-6 bg-sky-600 dark:bg-cyan-500 rounded-full border-4 border-[#F4F7FB] dark:border-[#020618] shadow-[0_0_10px_rgba(6,182,212,0.6)]" />
                <div className="bg-white dark:bg-[#0e1229] p-6 rounded-2xl shadow-sm dark:shadow-lg border border-slate-200 dark:border-cyan-500/20 hover:border-sky-400 dark:hover:border-cyan-500/50 transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="text-sky-700 dark:text-cyan-400 font-medium bg-[#EAF0F8] dark:bg-cyan-500/10 px-3 py-1 rounded-full text-xs sm:text-sm w-fit max-w-full">
                      {exp.period}
                    </span>
                  </div>
                  {exp.company && (
                    <h4 className="text-base sm:text-lg text-slate-700 dark:text-gray-300 mb-4 font-semibold">
                      {exp.company}
                    </h4>
                  )}
                  <ul
                    className={`text-slate-600 dark:text-gray-400 leading-relaxed list-disc list-inside space-y-2 ${
                      !exp.company ? "mt-4" : ""
                    }`}
                  >
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        {typeof bullet === "string" ? (
                          bullet
                        ) : (
                          <>
                            <strong className="text-slate-800 dark:text-gray-200">
                              {bullet.lead}
                            </strong>{" "}
                            {bullet.text}
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative mt-20 text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.25)] dark:drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] py-2"
        >
          {t.about.skillsTitle}
          <span className="absolute left-1/2 -bottom-4 -translate-x-1/2 w-2/3 h-8 rounded-full blur-2xl bg-sky-400/20 dark:bg-cyan-400/20" />
        </motion.h1>

        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="pt-5"
        >
          <Skills />
        </motion.div>
      </div>
    </>
  );
}
