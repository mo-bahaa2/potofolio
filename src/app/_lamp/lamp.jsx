"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import Link from "next/link";
import About from "../about/page";
import Projects from "../projects/page";
import Contact from "../contact/page";
import Services from "../services/page";
import { useApp } from "../../context/AppContext";

export function LampDemo() {
  const { t } = useApp();

  return (
    <>
      <LampContainer>
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 1,
            ease: "easeInOut",
          }}
          className="mt-8 bg-gradient-to-br from-slate-900 to-slate-600 dark:from-slate-200 dark:to-slate-500 py-4 bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-7xl leading-tight"
        >
          {t.hero.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 1,
            ease: "easeInOut",
          }}
          className="mt-4 md:mt-6 bg-gradient-to-br from-slate-700 to-slate-500 dark:from-slate-300 dark:to-slate-500 py-2 bg-clip-text text-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-transparent"
        >
          {t.hero.role}
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="/Mohamed_Bahaa_CV.pdf"
            download="Mohamed_Bahaa_CV.pdf"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 1,
              ease: "easeInOut",
            }}
            className="mt-8 px-6 py-3 bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white rounded-xl text-base sm:text-lg font-semibold transition-colors shadow-lg shadow-sky-600/20 dark:shadow-cyan-500/20"
          >
            {t.hero.downloadCv}
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 1,
              ease: "easeInOut",
            }}
            className="mt-8"
          >
            <Link
              href="/about"
              className="inline-block px-6 py-3 bg-white dark:bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-sky-200 dark:border-cyan-500/40 hover:bg-sky-50 dark:hover:bg-cyan-500 dark:hover:text-white rounded-xl text-base sm:text-lg font-semibold transition-colors shadow-sm"
            >
              {t.hero.aboutMe}
            </Link>
          </motion.div>
        </div>
      </LampContainer>
      <About />
      <Projects isHome={true} />
      <Services />
      <Contact />
    </>
  );
}

export const LampContainer = ({ children, className }) => {
  return (
    <div
      dir="ltr"
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F4F7FB] dark:bg-slate-950 w-full z-0 transition-colors duration-300",
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0">
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-sky-400/50 dark:from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-[#F4F7FB] dark:bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)] transition-colors duration-300" />
          <div className="absolute w-40 h-[100%] left-0 bg-[#F4F7FB] dark:bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)] transition-colors duration-300" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 1.5,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-sky-400/50 dark:to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-[#F4F7FB] dark:bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)] transition-colors duration-300" />
          <div className="absolute w-[100%] right-0 bg-[#F4F7FB] dark:bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)] transition-colors duration-300" />
        </motion.div>

        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-[#F4F7FB] dark:bg-slate-950 blur-2xl transition-colors duration-300" />
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-sky-400/40 dark:bg-cyan-500 opacity-50 blur-3xl" />

        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-sky-300/60 dark:bg-cyan-400 blur-2xl"
        />

        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-sky-500 dark:bg-cyan-400"
        />

        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-[#F4F7FB] dark:bg-slate-950 transition-colors duration-300" />
      </div>

      <div
        dir="auto"
        className="relative z-50 flex -translate-y-60 md:-translate-y-80 flex-col items-center px-5"
      >
        {children}
      </div>
    </div>
  );
};
