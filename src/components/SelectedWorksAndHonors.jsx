"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import FolderCard from "./FolderCard";
import { useApp } from "../context/AppContext";

const projectFolderFiles = [
  {
    name: "Aman App",
    meta: "Missing Person UI/UX",
    image: "/AMAN.png",
    href: "/projects/aman",
  },
  {
    name: "EduBot Platform",
    meta: "AI Educational UI/UX",
    image: "/edubot-cover.png",
    href: "https://www.behance.net/gallery/258523873/Edu-Bot",
  },
  {
    name: "Minders Magazine",
    meta: "React · Framer",
    image: "/magazine_minders.png",
    href: "https://minders-magazine.vercel.app/",
  },
  {
    name: "WEDI (وِدي)",
    meta: "Brand · 90+ UI/UX",
    image: "/Wady/cover.png",
    href: "/projects/wedi",
  },
];

const certificatesList = [
  {
    id: "cert-1",
    title: "Frontend Development Diploma",
    titleAr: "دبلومة تطوير الواجهات الأمامية (Front-End)",
    issuer: "Route IT Training Center",
    date: "2024",
    tag: "Development",
    tagAr: "برمجة",
    src: "/achement/FrontEnd.jpg",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind"],
  },
  {
    id: "cert-2",
    title: "User Experience Design",
    titleAr: "تصميم تجربة المستخدم (UX)",
    issuer: "Edraak Platform",
    date: "2024",
    tag: "UI/UX",
    tagAr: "UI/UX",
    src: "/achement/edrak_ux .jpg",
    skills: ["User Research", "Wireframing", "Usability Testing"],
  },
  {
    id: "cert-3",
    title: "Figma for UI/UX Design",
    titleAr: "احتراف Figma لتصميم الـ UI/UX",
    issuer: "Udemy Certified",
    date: "2024",
    tag: "UI/UX",
    tagAr: "UI/UX",
    src: "/achement/ui ux certificat.jpeg",
    skills: ["Figma", "Design Systems", "Prototyping"],
  },
  {
    id: "cert-4",
    title: "Figma UI/UX Crash Course",
    titleAr: "دورة مكثفة في Figma UI/UX",
    issuer: "Udemy Certified",
    date: "2024",
    tag: "UI/UX",
    tagAr: "UI/UX",
    src: "/achement/ui_ux udemy.png",
    skills: ["Auto Layout", "Components", "Variants"],
  },
  {
    id: "cert-5",
    title: "UX/UI E-commerce Workshop",
    titleAr: "ورشة تصميم تجربة المتاجر الإلكترونية",
    issuer: "Design Studio",
    date: "2024",
    tag: "Workshop",
    tagAr: "ورشة عمل",
    src: "/achement/UI-Ux.jpg",
    skills: ["E-commerce UX", "Checkout Flows", "Conversion Optimization"],
  },
  {
    id: "cert-6",
    title: "UI/UX Internship Program",
    titleAr: "برنامج تدريب UI/UX",
    issuer: "V.Connct",
    date: "2024",
    tag: "Internship",
    tagAr: "تدريب",
    src: "/achement/vconnect.jpeg",
    skills: ["Web App Design", "Client Handoff", "Team Collaboration"],
  },
  {
    id: "cert-7",
    title: "UI/UX Trainee & Contributor",
    titleAr: "متدرب ومساهم في UI/UX",
    issuer: "GDG On Campus — MUST",
    date: "2025",
    tag: "Community",
    tagAr: "مجتمع تقني",
    src: "/achement/Mohamed_Bahaa_Certificate_UI - UX Trainie_2025-1.png",
    skills: ["Google Tech", "Design Sprints", "Mentorship"],
  },
  {
    id: "cert-8",
    title: "Front-End Final Project",
    titleAr: "مشروع تخرج الـ Front-End",
    issuer: "IEEE MUST Student Branch",
    date: "2023",
    tag: "Development",
    tagAr: "برمجة",
    src: "/achement/M.Bahaa ( iEEE )-1.png",
    skills: ["JavaScript", "DOM Manipulation", "Responsive Web"],
  },
  {
    id: "cert-9",
    title: "Qayedny Internship Program",
    titleAr: "برنامج تدريب قيدني (Qayedny)",
    issuer: "Qayedny",
    date: "2024",
    tag: "Internship",
    tagAr: "تدريب",
    src: "/achement/qaydny.jpeg",
    skills: ["Product Design", "Interactive Prototypes"],
  },
];

const awardsList = [
  {
    id: "award-1",
    title: "1st Place — Nexera Challenge Session 1",
    titleAr: "المركز الأول — تحدي Nexera (الجلسة الأولى)",
    rank: "🥇 1st Place Winner",
    rankAr: "🥇 المركز الأول",
    issuer: "Nexera Tech Community",
    date: "2024",
    tag: "Competition",
    tagAr: "مسابقة",
    src: "/achement/first nexera.png",
    description:
      "Won 1st Place in a highly competitive UI/UX design challenge focused on rapid problem-solving, intuitive user journeys, and high-fidelity interactive prototyping.",
    descriptionAr:
      "فزت بالمركز الأول في تحدي تصميم UI/UX تنافسي ركز على حل المشاكل بسرعة، بناء رحلات مستخدم واضحة، وعمل Prototype تفاعلي متكامل.",
    link: "https://www.behance.net/gallery/241167183/ENXERA-Challenge-uiux-problem-solving",
  },
  {
    id: "award-2",
    title: "2nd Place — Nexera Challenge Session 2",
    titleAr: "المركز الثاني — تحدي Nexera (الجلسة الثانية)",
    rank: "🥈 2nd Place Winner",
    rankAr: "🥈 المركز الثاني",
    issuer: "Nexera Tech Community",
    date: "2024",
    tag: "Competition",
    tagAr: "مسابقة",
    src: "/achement/sec nexera.png",
    description:
      "Awarded 2nd Place in the advanced round of UX problem-solving challenges, designing complex user flows and micro-interactions under strict evaluation.",
    descriptionAr:
      "حصلت على المركز الثاني في المرحلة المتقدمة من تحديات حل مشاكل الـ UX وتصميم مسارات استخدام وتفاعلات دقيقة تحت تقييم لجنة تحكيم.",
    link: "https://www.behance.net/gallery/249939807/winner-NEXERA-CHALLANGE-Session2",
  },
  {
    id: "award-3",
    title: "2nd Place — Best Graduation Project",
    titleAr: "المركز الثاني — أفضل مشروع تخرج",
    rank: "🥈 2nd Place Nationwide",
    rankAr: "🥈 المركز الثاني على مستوى الجمهورية",
    issuer: "National Authority for Remote Sensing & Space Sciences (NARSS)",
    date: "2024",
    tag: "National Competition",
    tagAr: "مسابقة قومية",
    src: "/achement/graduation certificat.jpeg",
    description:
      "Automated Spatial Platform for Crop Monitoring & Requirements Estimation. Led the product UI/UX design and stakeholder requirements analysis with NARSS scientists.",
    descriptionAr:
      "منصة مكانية آلية لمراقبة المحاصيل وتقدير الاحتياجات. قدت تصميم الـ UI/UX وتحليل المتطلبات بالتعاون مع خبراء الهيئة القومية للاستشعار عن بُعد.",
  },
  {
    id: "award-4",
    title: "1st Place — IS402 Course Project Competition",
    titleAr: "المركز الأول — مسابقة مشاريع IS402",
    rank: "🥇 1st Place",
    rankAr: "🥇 المركز الأول",
    issuer: "Faculty of IT, MUST",
    date: "2024",
    tag: "University Award",
    tagAr: "جائزة جامعية",
    src: "/achement/WhatsApp Image 2026-05-22 at 11.49.30 PM.jpeg",
    description:
      "Centralized Academic & Campus Services Platform for International Students at MUST. Designed UI/UX and developed front-end interfaces.",
    descriptionAr:
      "منصة موحدة للخدمات الأكاديمية والجامعية للطلاب الوافدين بجامعة MUST. قمت بتصميم الـ UI/UX وتطوير واجهات الـ Front-End.",
  },
  {
    id: "award-5",
    title: "Honorable Mention — ICPC ECPC 2024",
    titleAr: "شهادة تقدير — مسابقة ICPC ECPC 2024",
    rank: "🏅 Honorable Mention",
    rankAr: "🏅 تقدير شرفي",
    issuer: "Egyptian Collegiate Programming Contest",
    date: "2024",
    tag: "Problem Solving",
    tagAr: "حل مشكلات برمجية",
    src: "/achement/Ecpc.jpg",
    description:
      "Competed in the prestigious regional algorithmic problem solving competition representing MUST university.",
    descriptionAr:
      "شاركت في المسابقة المصرية للبرمجة التنافسية وحل الخوارزميات ممثلاً عن جامعة MUST.",
  },
  {
    id: "award-6",
    title: "UI/UX Mentor Recognition",
    titleAr: "تكريم كـ Mentor في مجال UI/UX",
    rank: "⭐ Mentor",
    rankAr: "⭐ موجه (Mentor)",
    issuer: "Nexera Tech Community",
    date: "2025",
    tag: "Mentorship",
    tagAr: "توجيه وإرشاد",
    src: "/achement/mintor nexera.png",
    description:
      "Recognized as a UI/UX mentor guiding aspiring designers through user research, Figma mastery, and design thinking workflows.",
    descriptionAr:
      "تم تكريمي كموجه UI/UX لمساعدة المصممين الجدد في أبحاث المستخدم، احتراف Figma، وأسلوب التفكير التصميمي.",
  },
];

export default function SelectedWorksAndHonors() {
  const router = useRouter();
  const { t, isAr, isDark } = useApp();

  const [modalType, setModalType] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (previewItem) {
          setPreviewItem(null);
        } else {
          setModalType(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  const goToProjects = () => {
    router.push("/projects");
  };

  const certificateFolderFiles = certificatesList.slice(0, 4).map((c) => ({
    name: isAr ? c.titleAr : c.title,
    meta: `${c.issuer} · ${c.date}`,
    image: c.src,
  }));

  const awardFolderFiles = awardsList.slice(0, 4).map((a) => ({
    name: isAr ? a.titleAr : a.title,
    meta: isAr ? a.rankAr : a.rank,
    image: a.src,
  }));

  const folderTone = isDark ? "dark" : "light";
  const arrowChar = isAr ? "←" : "→";

  return (
    <section className="relative py-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-sky-500/10 via-blue-500/10 to-indigo-500/10 dark:from-cyan-500/10 dark:via-blue-500/10 dark:to-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t.selectedWorks.headingLead}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-indigo-400">
            {t.selectedWorks.headingHighlight}
          </span>
        </h2>
        <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4">
          {t.selectedWorks.subtitle}
        </p>
      </motion.div>

      {/* 3 Glass Folder Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-14 gap-x-8 justify-items-center relative z-10">
        {/* FOLDER 1: PROJECTS */}
        <motion.div
          data-cursor-label={t.selectedWorks.folders.projects.label}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0 }}
          className="flex flex-col items-center"
        >
          <FolderCard
            label={t.selectedWorks.folders.projects.label}
            meta={14}
            tone={folderTone}
            files={projectFolderFiles}
            width={320}
            appearDelay={0}
            onSelect={goToProjects}
            menu={[
              {
                label: t.selectedWorks.folders.projects.menuLabel,
                onSelect: goToProjects,
              },
            ]}
          />
          <button
            type="button"
            onClick={goToProjects}
            className="mt-4 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors flex items-center gap-1.5 group cursor-pointer"
          >
            <span>{t.selectedWorks.folders.projects.cta}</span>
            <span
              className={`${
                isAr ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
              } transition-transform`}
            >
              {arrowChar}
            </span>
          </button>
        </motion.div>

        {/* FOLDER 2: CERTIFICATES */}
        <motion.div
          data-cursor-label={t.selectedWorks.folders.certificates.label}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <FolderCard
            label={t.selectedWorks.folders.certificates.label}
            meta={certificatesList.length}
            tone={folderTone}
            files={certificateFolderFiles}
            width={320}
            appearDelay={120}
            onSelect={() => setModalType("certificates")}
            menu={[
              {
                label: t.selectedWorks.folders.certificates.menuLabel,
                onSelect: () => setModalType("certificates"),
              },
            ]}
          />
          <button
            type="button"
            onClick={() => setModalType("certificates")}
            className="mt-4 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors flex items-center gap-1.5 group cursor-pointer"
          >
            <span>
              {t.selectedWorks.folders.certificates.cta(certificatesList.length)}
            </span>
            <span
              className={`${
                isAr ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
              } transition-transform`}
            >
              {arrowChar}
            </span>
          </button>
        </motion.div>

        {/* FOLDER 3: AWARDS */}
        <motion.div
          data-cursor-label={t.selectedWorks.folders.awards.label}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center md:col-span-2 lg:col-span-1"
        >
          <FolderCard
            label={t.selectedWorks.folders.awards.label}
            meta={awardsList.length}
            tone={folderTone}
            files={awardFolderFiles}
            width={320}
            appearDelay={240}
            onSelect={() => setModalType("awards")}
            menu={[
              {
                label: t.selectedWorks.folders.awards.menuLabel,
                onSelect: () => setModalType("awards"),
              },
            ]}
          />
          <button
            type="button"
            onClick={() => setModalType("awards")}
            className="mt-4 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold text-sky-700 hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors flex items-center gap-1.5 group cursor-pointer"
          >
            <span>{t.selectedWorks.folders.awards.cta(awardsList.length)}</span>
            <span
              className={`${
                isAr ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
              } transition-transform`}
            >
              {arrowChar}
            </span>
          </button>
        </motion.div>
      </div>

      {/* MODAL: CERTIFICATES & AWARDS VIEWER */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            key="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 dark:bg-black/85 backdrop-blur-md"
            onClick={() => {
              setModalType(null);
              setPreviewItem(null);
            }}
          >
            <motion.div
              key="modal-content"
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-5xl bg-white dark:bg-[#090d1f] border border-slate-200 dark:border-cyan-500/25 rounded-3xl overflow-hidden shadow-2xl dark:shadow-[0_0_60px_rgba(6,182,212,0.18)] max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex flex-col gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-slate-900/80 backdrop-blur-md">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-100 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400 font-bold text-lg flex-shrink-0">
                      {modalType === "certificates" ? "📜" : "🏆"}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {modalType === "certificates"
                          ? t.selectedWorks.modal.certificatesTitle
                          : t.selectedWorks.modal.awardsTitle}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400">
                        {modalType === "certificates"
                          ? t.selectedWorks.modal.certificatesCount(
                              certificatesList.length
                            )
                          : t.selectedWorks.modal.awardsCount(awardsList.length)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setModalType(null);
                      setPreviewItem(null);
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-200/70 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/15 text-slate-700 dark:text-gray-300 dark:hover:text-white transition-colors cursor-pointer flex-shrink-0 text-base"
                    aria-label={t.selectedWorks.modal.close}
                  >
                    ✕
                  </button>
                </div>

                {/* Quick Switch Tabs */}
                <div className="flex bg-slate-200/70 dark:bg-white/5 rounded-xl p-1 border border-slate-200 dark:border-white/10 w-full sm:w-fit self-start">
                  <button
                    type="button"
                    onClick={() => {
                      setModalType("certificates");
                      setPreviewItem(null);
                    }}
                    className={`flex-1 sm:flex-initial px-3.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer min-h-[34px] ${
                      modalType === "certificates"
                        ? "bg-white text-sky-700 dark:bg-cyan-500/20 dark:text-cyan-300 font-semibold shadow-sm"
                        : "text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white"
                    }`}
                  >
                    {t.selectedWorks.modal.tabCertificates(
                      certificatesList.length
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalType("awards");
                      setPreviewItem(null);
                    }}
                    className={`flex-1 sm:flex-initial px-3.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer min-h-[34px] ${
                      modalType === "awards"
                        ? "bg-white text-sky-700 dark:bg-cyan-500/20 dark:text-cyan-300 font-semibold shadow-sm"
                        : "text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white"
                    }`}
                  >
                    {t.selectedWorks.modal.tabAwards(awardsList.length)}
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                {/* CERTIFICATES GRID */}
                {modalType === "certificates" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {certificatesList.map((cert) => (
                      <div
                        key={cert.id}
                        onClick={() => setPreviewItem(cert)}
                        className="group bg-[#F8FAFC] dark:bg-[#0d1225] border border-slate-200 dark:border-white/5 hover:border-sky-400 dark:hover:border-cyan-500/40 rounded-2xl overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 dark:hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-200 dark:bg-black/40 mb-3">
                            <Image
                              src={cert.src}
                              alt={isAr ? cert.titleAr : cert.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                              <span className="text-xs text-white bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md">
                                {t.selectedWorks.modal.zoomHint}
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-sky-700 dark:text-cyan-400 bg-sky-100 dark:bg-cyan-500/10 px-2 py-0.5 rounded">
                            {isAr ? cert.tagAr : cert.tag}
                          </span>
                          <h4 className="text-slate-900 dark:text-white font-bold text-sm mt-2 line-clamp-2">
                            {isAr ? cert.titleAr : cert.title}
                          </h4>
                          <p className="text-slate-500 dark:text-gray-400 text-xs mt-1">
                            {cert.issuer} {cert.date && `• ${cert.date}`}
                          </p>
                        </div>

                        {cert.skills && (
                          <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-slate-200 dark:border-white/5">
                            {cert.skills.slice(0, 3).map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="text-[10px] text-slate-600 dark:text-gray-400 bg-slate-200/70 dark:bg-white/5 px-1.5 py-0.5 rounded"
                              >
                                {skill}
                              </span>
                            ))}
                            {cert.skills.length > 3 && (
                              <span className="text-[10px] text-slate-400 dark:text-gray-500">
                                +{cert.skills.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* AWARDS GRID */}
                {modalType === "awards" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {awardsList.map((award) => (
                      <div
                        key={award.id}
                        onClick={() => setPreviewItem(award)}
                        className="group bg-[#F8FAFC] dark:bg-[#0d1225] border border-slate-200 dark:border-white/5 hover:border-amber-400 dark:hover:border-yellow-500/40 rounded-2xl overflow-hidden p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-200 dark:bg-black/40 mb-3">
                            <Image
                              src={award.src}
                              alt={isAr ? award.titleAr : award.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute top-2 start-2 bg-black/70 backdrop-blur-sm border border-yellow-500/30 text-yellow-300 text-xs font-bold px-2.5 py-1 rounded-lg">
                              {isAr ? award.rankAr : award.rank}
                            </div>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-amber-700 dark:text-yellow-400 bg-amber-100 dark:bg-yellow-500/10 px-2 py-0.5 rounded">
                            {isAr ? award.tagAr : award.tag}
                          </span>
                          <h4 className="text-slate-900 dark:text-white font-bold text-base mt-2">
                            {isAr ? award.titleAr : award.title}
                          </h4>
                          <p className="text-slate-500 dark:text-gray-400 text-xs mt-1">
                            {award.issuer} {award.date && `• ${award.date}`}
                          </p>
                          {(isAr ? award.descriptionAr : award.description) && (
                            <p className="text-slate-600 dark:text-gray-300 text-xs mt-2 line-clamp-3 leading-relaxed">
                              {isAr ? award.descriptionAr : award.description}
                            </p>
                          )}
                        </div>

                        {award.link && (
                          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/5 flex justify-end">
                            <a
                              href={award.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-xs font-semibold text-amber-700 hover:text-amber-600 dark:text-yellow-400 dark:hover:text-yellow-300 transition-colors inline-flex items-center gap-1"
                            >
                              <span>{t.selectedWorks.modal.viewBehance}</span>
                              <span>↗</span>
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX: FULL IMAGE PREVIEW */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/70 dark:bg-black/90 backdrop-blur-lg"
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              key="lightbox-card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-4xl w-full bg-white dark:bg-[#0b1022] border border-slate-200 dark:border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-slate-900/60">
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-base sm:text-lg">
                    {isAr ? previewItem.titleAr : previewItem.title}
                  </h4>
                  <p className="text-xs text-sky-700 dark:text-cyan-400">
                    {previewItem.issuer}{" "}
                    {previewItem.date && `• ${previewItem.date}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={t.selectedWorks.modal.close}
                >
                  ✕
                </button>
              </div>

              <div className="relative w-full h-[55vh] sm:h-[65vh] bg-slate-100 dark:bg-black/60 flex items-center justify-center p-2">
                <Image
                  src={previewItem.src}
                  alt={isAr ? previewItem.titleAr : previewItem.title}
                  fill
                  className="object-contain p-2"
                  sizes="100vw"
                />
              </div>

              {(isAr ? previewItem.descriptionAr : previewItem.description) && (
                <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-slate-900/40">
                  <p className="text-slate-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {isAr
                      ? previewItem.descriptionAr
                      : previewItem.description}
                  </p>
                  {previewItem.link && (
                    <a
                      href={previewItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-bold text-sky-700 hover:text-sky-600 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>{t.selectedWorks.modal.exploreExternal}</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
