"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import { useApp } from "../context/AppContext";

export default function Notfound() {
  const { isAr } = useApp();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] dark:bg-[#020618] px-4 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-xl"
      >
        <h1 className="text-7xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.35)] mb-6">
          404
        </h1>
        <p className="text-slate-900 dark:text-white text-2xl md:text-3xl font-semibold mb-4">
          {isAr ? "الصفحة دي مش موجودة" : "Page Not Found"}
        </p>
        <p className="text-slate-600 dark:text-white/60 mb-6">
          {isAr
            ? "معلش، الصفحة اللي بتدور عليها مش موجودة أو اتنقلت لمكان تاني."
            : "Sorry, the page you are looking for doesn't exist or has been moved."}
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white font-bold rounded-2xl shadow-md transition"
        >
          {isAr ? "ارجع للرئيسية" : "Go Back Home"}
        </Link>
      </motion.div>
    </div>
  );
}
