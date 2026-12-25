"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrophy, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Link from "next/link";
import { useApp } from "../../context/AppContext";

export default function Projects({ isHome = false }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSubFilter, setActiveSubFilter] = useState("all");
  const { t, isAr } = useApp();

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setActiveSubFilter("all");
  };

  const featuredIcons = {
    "feat-1": {
      icon: <FaTrophy className="text-amber-500 dark:text-yellow-400 text-3xl" />,
      link: null,
    },
    "feat-2": {
      icon: (
        <Image
          src="/must_logo.png"
          alt="MUST Logo"
          width={40}
          height={40}
          className="object-contain"
        />
      ),
      link: "/projects/must",
    },
  };

  const portfolioProjects = [
    {
      id: "new-wedi",
      src: "/Wady/cover.png",
      name: "WEDI — On-Demand Moving & Cargo Platform",
      nameAr: "وِدي (WEDI) — من هنا لهنالك",
      demo: "/projects/wedi",
      github: null,
      type: "freelance",
      category: ["UI/UX", "Front-End"],
      skills: ["Product Design", "Front-End", "Brand Identity", "90+ Screens", "Admin Dashboard"],
      isInternal: true,
    },
    {
      id: "new-minders",
      src: "/magazine_minders.png",
      name: "Minders Magazine — App-like Reading Experience",
      nameAr: "مجلة Minders — تجربة قراءة شبيهة بالتطبيقات",
      demo: "https://minders-magazine.vercel.app/",
      github: null,
      type: "freelance",
      category: ["Front-End", "UI/UX", "Back-End"],
      skills: ["UI/UX", "React", "TypeScript", "Tailwind", "Framer Motion", "PWA"],
    },
    {
      id: "new-1",
      src: "/edubot-cover.png",
      name: "Edubot — AI-Powered Educational Platform",
      nameAr: "Edubot — منصة تعليمية مدعومة بالـ AI",
      demo: "https://www.behance.net/gallery/258523873/Edu-Bot",
      github: null,
      type: "freelance",
      category: "UI/UX",
      skills: ["UI/UX", "Figma", "Prototyping"],
      isInternal: false,
    },
    {
      id: "new-3",
      src: "/AMAN.png",
      name: "Aman — Missing Person Reporting App",
      nameAr: "أمان — تطبيق الإبلاغ عن المفقودين",
      demo: "/projects/aman",
      github: null,
      type: "freelance",
      category: "UI/UX",
      skills: ["UI/UX", "Wireframing", "Prototyping"],
      isInternal: true,
    },
    {
      id: "old-ui-0",
      src: "/winner2.png",
      name: "UI UX Challenges Problems Solving session 2",
      nameAr: "تحديات حل مشاكل UI/UX — الجلسة الثانية",
      demo: "https://www.behance.net/gallery/249939807/winner-NEXERA-CHALLANGE-Session2",
      type: "personal",
      category: "UI/UX",
      skills: ["UI/UX"],
    },
    {
      id: "old-ui-1",
      src: "/winner1.png",
      name: "UI UX Challenges Problems Solving session 1",
      nameAr: "تحديات حل مشاكل UI/UX — الجلسة الأولى",
      demo: "https://www.behance.net/gallery/241167183/ENXERA-Challenge-uiux-problem-solving",
      type: "personal",
      category: "UI/UX",
      skills: ["UI/UX"],
    },
    {
      id: "old-dev-1",
      src: "/cozie.png",
      name: "Cozy-classic",
      nameAr: "Cozy-classic — موقع متجر",
      demo: "https://mo-bahaa2.github.io/Cozy-classic/index.html",
      github: "https://github.com/mo-bahaa2/Cozy-classic.git",
      type: "freelance",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-2",
      src: "/frehCart.png",
      name: "E-commerce web",
      nameAr: "FreshCart — متجر إلكتروني متكامل",
      demo: "https://fresh-cart-ecru-tau.vercel.app/",
      github: "https://github.com/mo-bahaa2/fresh-cart",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End", "React"],
    },
    {
      id: "old-dev-3",
      src: "/wather.png",
      name: "Weather App",
      nameAr: "تطبيق حالة الطقس",
      demo: "https://mo-bahaa2.github.io/wather/",
      github: "https://github.com/mo-bahaa2/wather",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-4",
      src: "/gamereviewer.png",
      name: "Game Reviewer",
      nameAr: "منصة مراجعة الألعاب",
      demo: "https://mo-bahaa2.github.io/Game-review/",
      github: "https://github.com/mo-bahaa2/Game-review",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-5",
      src: "/quize_app.png",
      name: "Quiz App",
      nameAr: "تطبيق اختبارات تفاعلي",
      demo: "https://mo-bahaa2.github.io/Quize-App/",
      github: "https://github.com/mo-bahaa2/Quize-App",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-6",
      src: "/start_fream _work.png",
      name: "React Framework",
      nameAr: "تطبيق React Framework",
      demo: "https://react-fream-work.vercel.app/",
      github: "https://github.com/mo-bahaa2/React-freamWork.git",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End", "React"],
    },
    {
      id: "old-dev-7",
      src: "/random_qoute.png",
      name: "Random Quote",
      nameAr: "مولد اقتباسات عشوائية",
      demo: "https://mo-bahaa2.github.io/Random-Quote/",
      github: "https://github.com/mo-bahaa2/Random-Quote.git",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-8",
      src: "/bookmark.png",
      name: "Bookmark",
      nameAr: "مدير الروابط المفضلة (Bookmark)",
      demo: "https://mo-bahaa2.github.io/Bookmark/",
      github: "https://github.com/mo-bahaa2/Bookmark.git",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-dev-9",
      src: "/danisels.png",
      name: "Daniels Portfolio",
      nameAr: "Daniels — بورتفوليو شخصي",
      demo: "https://mo-bahaa2.github.io/Daniels/",
      github: "https://github.com/mo-bahaa2/Daniels",
      type: "personal",
      category: "Front-End",
      skills: ["Front-End"],
    },
    {
      id: "old-ui-2",
      src: "/Frame 190.png",
      name: "Soria News",
      nameAr: "Soria News — تطبيق أخبار",
      demo: "https://www.behance.net/gallery/229326663/Soria-News",
      type: "freelance",
      category: "UI/UX",
      skills: ["UI/UX"],
    },
    {
      id: "old-ui-3",
      src: "/MacBook Air - 2.png",
      name: "Comfort Trip UI/UX",
      nameAr: "Comfort Trip — تجربة سفر وسياحة",
      demo: "https://www.behance.net/gallery/222158451/Comfort-Trip",
      type: "personal",
      category: "UI/UX",
      skills: ["UI/UX"],
    },
    {
      id: "old-ui-4",
      src: "/cover.png",
      name: "Motorji",
      nameAr: "Motorji — تطبيق خدمات سيارات",
      demo: "https://www.behance.net/gallery/227124473/Motorji",
      type: "personal",
      category: "UI/UX",
      skills: ["UI/UX"],
    },
  ];

  const filteredProjects = portfolioProjects.filter((project) => {
    if (isHome) {
      return ["new-wedi", "new-minders", "new-3"].includes(project.id);
    }

    if (activeFilter !== "all" && project.type !== activeFilter) return false;

    if (activeSubFilter !== "all") {
      if (Array.isArray(project.category)) {
        if (!project.category.includes(activeSubFilter)) return false;
      } else {
        if (project.category !== activeSubFilter) return false;
      }
    }

    return true;
  });

  const filters = [
    {
      id: "all",
      label: t.projects.filters.all,
      count: portfolioProjects.length,
    },
    {
      id: "freelance",
      label: t.projects.filters.freelance,
      count: portfolioProjects.filter((p) => p.type === "freelance").length,
    },
    {
      id: "personal",
      label: t.projects.filters.personal,
      count: portfolioProjects.filter((p) => p.type === "personal").length,
    },
  ];

  const getSubFiltersCount = (category) => {
    return portfolioProjects.filter(
      (p) =>
        p.type === activeFilter &&
        (Array.isArray(p.category)
          ? p.category.includes(category)
          : p.category === category)
    ).length;
  };

  return (
    <section
      id="projects"
      className={`${
        isHome ? "py-10" : "min-h-screen py-20"
      } bg-[#F4F7FB] dark:bg-[#020618] overflow-hidden transition-colors duration-300`}
    >
      <div className="px-4 md:px-20 max-w-7xl mx-auto">
        {/* FEATURED ACADEMIC PROJECTS */}
        {!isHome && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24 relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-sky-400/15 dark:bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-12 text-center tracking-tight">
              {t.projects.featuredLead}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500">
                {t.projects.featuredHighlight}
              </span>
            </h2>

            <div className="flex flex-col gap-8">
              {t.projects.featured.map((item, idx) => {
                const meta = featuredIcons[item.id];
                const CardContent = (
                  <motion.div
                    key={item.id}
                    data-cursor-label={item.title}
                    initial={{ opacity: 0, x: isAr ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className={`bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-sm dark:shadow-none hover:border-sky-400 dark:hover:bg-white/[0.05] transition-all duration-300 relative overflow-hidden group ${
                      meta.link
                        ? "cursor-pointer hover:border-sky-500 dark:hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(14,165,233,0.12)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                        : ""
                    }`}
                  >
                    <div className="absolute top-0 end-0 w-64 h-64 bg-sky-400/10 dark:bg-cyan-500/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex flex-col md:flex-row gap-6 items-start relative z-10">
                      <div className="bg-[#EAF0F8] dark:bg-slate-900/50 w-16 h-16 flex items-center justify-center rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden flex-shrink-0">
                        {meta.icon}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-cyan-400 transition-colors">
                            {item.title}
                          </h3>
                        </div>

                        <p className="text-sky-700 dark:text-cyan-400 font-medium mb-4">
                          {item.subtitle}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="px-3 py-1 bg-amber-100 text-amber-800 border-amber-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30 text-sm font-semibold rounded-full border flex items-center gap-2">
                            {item.award}
                          </span>
                          {item.roles.map((role) => (
                            <span
                              key={role}
                              className="px-3 py-1 bg-[#EAF0F8] dark:bg-white/5 text-slate-700 dark:text-gray-300 text-sm rounded-full border border-slate-200 dark:border-white/10"
                            >
                              {role}
                            </span>
                          ))}
                        </div>

                        <ul className="space-y-3">
                          {item.description.map((desc, i) => (
                            <li
                              key={i}
                              className="text-slate-600 dark:text-gray-400 flex items-start gap-3 leading-relaxed"
                            >
                              <span className="text-sky-600 dark:text-cyan-500 mt-1.5">
                                •
                              </span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {meta.link && (
                          <div className="mt-6 inline-flex items-center gap-2 text-sky-700 dark:text-cyan-400 font-bold group-hover:text-sky-600 dark:group-hover:text-cyan-300 transition-colors">
                            <span>{t.projects.viewDetails}</span>
                            <span
                              className={`${
                                isAr
                                  ? "group-hover:-translate-x-1"
                                  : "group-hover:translate-x-1"
                              } transition-transform`}
                            >
                              {isAr ? "←" : "→"}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );

                return meta.link ? (
                  <Link href={meta.link} key={item.id} className="block">
                    {CardContent}
                  </Link>
                ) : (
                  <React.Fragment key={item.id}>{CardContent}</React.Fragment>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* PORTFOLIO GRID */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-12 text-center tracking-tight">
            {t.projects.myProjectsLead}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500">
              {t.projects.myProjectsHighlight}
            </span>
          </h2>

          {/* Primary Filter Buttons */}
          {!isHome && (
            <>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => handleFilterChange(filter.id)}
                    className={`px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-medium transition-all duration-300 min-h-[40px] cursor-pointer ${
                      activeFilter === filter.id
                        ? "bg-sky-600 dark:bg-cyan-500 text-white shadow-[0_0_20px_rgba(14,165,233,0.35)] dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105"
                        : "bg-white dark:bg-white/5 text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-transparent hover:bg-[#EAF0F8] dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {filter.label}{" "}
                    <span className="ms-1 opacity-70 text-xs sm:text-sm">
                      ({filter.count})
                    </span>
                  </button>
                ))}
              </div>

              {/* Secondary Sub-Filters for Personal */}
              <AnimatePresence>
                {activeFilter === "personal" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-wrap justify-center gap-3 mb-12 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveSubFilter("all")}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                        activeSubFilter === "all"
                          ? "bg-slate-900 text-white dark:bg-white/20 dark:text-white border border-slate-900 dark:border-white/30"
                          : "bg-white dark:bg-transparent border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:border-slate-400 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {t.projects.filters.subAll} (
                      {
                        portfolioProjects.filter((p) => p.type === "personal")
                          .length
                      }
                      )
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSubFilter("Front-End")}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                        activeSubFilter === "Front-End"
                          ? "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-500/30 dark:text-blue-300 border dark:border-blue-500/50"
                          : "bg-white dark:bg-transparent border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:border-slate-400 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {t.projects.filters.frontend} (
                      {getSubFiltersCount("Front-End")})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSubFilter("UI/UX")}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                        activeSubFilter === "UI/UX"
                          ? "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/30 dark:text-purple-300 border dark:border-purple-500/50"
                          : "bg-white dark:bg-transparent border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:border-slate-400 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {t.projects.filters.uiux} ({getSubFiltersCount("UI/UX")})
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  data-cursor-label={isAr ? project.nameAr : project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm dark:shadow-none hover:border-sky-400 dark:hover:border-cyan-500/30 hover:shadow-[0_12px_30px_rgba(14,165,233,0.12)] dark:hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 dark:from-slate-900 via-transparent to-transparent z-10" />
                    <Image
                      src={project.src}
                      alt={isAr ? project.nameAr : project.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    />

                    {/* Tags */}
                    <div className="absolute top-4 start-4 z-20 flex flex-wrap gap-2">
                      <span
                        className={`px-3 py-1 text-xs font-bold rounded-full backdrop-blur-md border ${
                          project.type === "freelance"
                            ? "bg-emerald-600/80 dark:bg-emerald-500/20 text-white dark:text-emerald-300 border-emerald-400/50 dark:border-emerald-500/30"
                            : "bg-purple-600/80 dark:bg-purple-500/20 text-white dark:text-purple-300 border-purple-400/50 dark:border-purple-500/30"
                        }`}
                      >
                        {project.type === "freelance"
                          ? t.projects.typeBadge.freelance
                          : t.projects.typeBadge.personal}
                      </span>
                      <span className="px-3 py-1 text-xs font-bold rounded-full backdrop-blur-md border bg-slate-900/70 dark:bg-slate-800/50 text-white dark:text-gray-300 border-white/15">
                        {Array.isArray(project.category)
                          ? project.category.join(" & ")
                          : project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-slate-900 dark:text-white text-lg sm:text-xl font-bold mb-3 line-clamp-2">
                      {isAr ? project.nameAr : project.name}
                    </h3>

                    <div
                      className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 mt-auto"
                      dir="ltr"
                    >
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] sm:text-xs font-medium text-slate-600 dark:text-gray-400 bg-[#EAF0F8] dark:bg-white/5 px-2 sm:px-2.5 py-1 rounded-md border border-slate-200/80 dark:border-white/5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 sm:gap-3 pt-4 border-t border-slate-200 dark:border-white/5">
                      {project.isInternal ? (
                        <Link
                          href={project.demo}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#EAF0F8] dark:bg-white/5 text-slate-800 dark:text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-sky-600 dark:hover:bg-cyan-500 hover:text-white transition-colors group/btn min-h-[44px]"
                        >
                          <span>{t.projects.viewUiScreens}</span>
                          <FaExternalLinkAlt className="text-xs opacity-60 group-hover/btn:opacity-100" />
                        </Link>
                      ) : (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#EAF0F8] dark:bg-white/5 text-slate-800 dark:text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-sky-600 dark:hover:bg-cyan-500 hover:text-white transition-colors group/btn min-h-[44px]"
                        >
                          <span>{t.projects.viewProject}</span>
                          <FaExternalLinkAlt className="text-xs opacity-60 group-hover/btn:opacity-100" />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 sm:px-4 flex items-center justify-center bg-[#EAF0F8] dark:bg-white/5 text-slate-700 dark:text-gray-300 text-lg rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors min-h-[44px]"
                          title={t.projects.viewSourceCode}
                          aria-label={t.projects.viewSourceCode}
                        >
                          <FaGithub />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {isHome && (
            <div className="mt-12 flex justify-center">
              <Link
                href="/projects"
                className="px-8 py-3 bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white rounded-full font-bold text-lg shadow-[0_6px_20px_rgba(14,165,233,0.35)] dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
              >
                {t.projects.viewAllProjects}
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
