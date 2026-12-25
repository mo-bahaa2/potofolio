"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";
import { useApp } from "../../../context/AppContext";

const BRAND_COLORS = [
  {
    hex: "#1A1F3D",
    nameAr: "Navy — اللون الأساسي",
    nameEn: "Navy — Primary",
  },
  {
    hex: "#FF6835",
    nameAr: "Orange — الإجراءات الرئيسية",
    nameEn: "Orange — Primary CTA",
  },
  {
    hex: "#6C63FF",
    nameAr: "Purple — لون مساعد",
    nameEn: "Purple — Secondary Accent",
  },
  {
    hex: "#F2F4F8",
    nameAr: "Light — الخلفيات",
    nameEn: "Light — Surfaces",
  },
  {
    hex: "#1E1E1E",
    nameAr: "Black — النصوص",
    nameEn: "Black — Typography",
  },
];

const MOBILE_SCREENS = [
  { src: "/Wady/splash screen (1).png", alt: "WEDI Splash Screen" },
  { src: "/Wady/home page (1).png", alt: "WEDI Home Screen" },
  {
    src: "/Wady/الحموله سليمه و بداء الرحله.png",
    alt: "WEDI Cargo Inspection & Start Trip",
  },
  {
    src: "/Wady/رحلات الحاليه غير موجوده.png",
    alt: "WEDI Trips & 90+ Screens",
  },
];

const DASHBOARD_SCREENS = [
  {
    src: "/Wady/Screenshot 2026-12-25 193023.png",
    alt: "WEDI Admin Dashboard Screen 1",
  },
  {
    src: "/Wady/Screenshot 2026-12-25 193049.png",
    alt: "WEDI Admin Dashboard Screen 2",
  },
  {
    src: "/Wady/Screenshot 2026-12-25 193120.png",
    alt: "WEDI Admin Dashboard Screen 3",
  },
  {
    src: "/Wady/Screenshot 2026-12-25 193215.png",
    alt: "WEDI Admin Dashboard Screen 4",
  },
];

export default function WediProject() {
  const { isAr } = useApp();
  const BackArrow = isAr ? FaArrowRight : FaArrowLeft;

  const content = isAr
    ? {
        back: "رجوع للمشاريع",
        title: "وِدي (WEDI) — من هنا لهنالك",
        subtitle:
          "منصة نقل عند الطلب · بناء الهوية الكاملة (الاسم واللوجو والألوان) + نموذج العمل + +90 شاشة للموبايل ولوحة الإدارة",
        badges: ["Freelance Startup", "Product Designer & Front-End Developer", "+90 Screens", "Brand Identity", "Business Model"],
        caseStudyTitle: "دراسة الحالة قيد التجهيز — هتنزل قريب",
        caseStudyBody:
          "العميل جالي بالفكرة بس من غير اسم ولا لوجو ولا ألوان ولا خطة بيزنس — بنيت ليه الهوية البصرية الكاملة (Brand Identity)، واختيار اسم «وِدي» واللوجو، ونموذج العمل واستراتيجية المنتج، وصممت أكثر من 90 شاشة للموبايل ولوحة تحكم الإدارة. الـ Case Study الكاملة بتتجهز حالياً وهتنزل قريب، وتقدر تشوف تحت ملخص الفكرة والقرارات وأهم الشاشات.",
        ideaTitle: "فكرة المشروع والمشكلة اللي بنحلها",
        ideaP1:
          "وِدي منصة نقل عند الطلب بتربط الأشخاص اللي محتاجين ينقلوا عفش أو بضائع أو أغراض شخصية بسائقين عربيات ربع نقل موثّقين. العميل بيحدد مكان الاستلام والتسليم، ويوضح طبيعة الحمولة، ويستقبل عروض من السائقين ويختار العرض المناسب ليه.",
        ideaP2:
          "الفكرة مش بس تسهيل طلب عربية نقل، لكن إن العميل يبقى عارف هينقل مع مين، هيدفع كام، وإزاي يتابع الرحلة ويتأكد من سلامة حاجته من الاستلام للتسليم — مع توثيق حالة المنقولات بالصور قبل النقل وعند التسليم لحسم أي خلاف.",
        roleTitle: "دوري في المشروع (Product Designer & Front-End Developer)",
        roleBullets: [
          "ابتكار الاسم «وِدي»، تصميم اللوجو وبناء الهوية البصرية الكاملة (Brand Identity) ونظام الألوان والخطوط (Tajawal RTL-first).",
          "بناء نموذج العمل (Business Model) واستراتيجية المنتج وتحليل المنافسين (مثل منصة نقلة).",
          "تحديد نطاق الـ MVP وفصل الوظائف الأساسية عن المراحل المستقبلية.",
          "بناء الـ Information Architecture والـ User Flows للعميل والسائق ولوحة الإدارة.",
          "تصميم حالات الرحلة والاستثناءات (الإلغاء، فشل الدفع عبر Paymob، والنزاعات).",
          "تصميم +90 شاشة (تطبيق الموبايل + لوحة الإدارة Web) وتطوير واجهات الـ Front-End التفاعلية.",
        ],
        usersTitle: "المستخدمون الأساسيون ونطاق الـ MVP",
        users: [
          {
            role: "العميل (Customer)",
            need: "يطلب عربية ربع نقل، يقارن العروض، يتابع الرحلة ويتأكد من سلامة المنقولات.",
          },
          {
            role: "السائق (Driver)",
            need: "يستقبل الطلبات المناسبة، يقدم عرض، ينفذ الرحلة ويوثّق التسليم بـ QR/OTP ويتابع مستحقاته.",
          },
          {
            role: "الإدارة (Admin)",
            need: "تراجع مستندات السائقين، تتابع الرحلات والمدفوعات، وتتدخل لحل النزاعات.",
          },
        ],
        journeyTitle: "رحلة العميل في التطبيق (6 محطات واضحة)",
        journeySteps: [
          {
            step: "01",
            title: "إنشاء طلب النقل",
            desc: "تحديد الاستلام والتسليم في شاشة واحدة، وصف الحمولة بالصور، وتأكيد سياسة المنقولات الممنوعة.",
          },
          {
            step: "02",
            title: "تحديد السعر وعروض السائقين",
            desc: "سعر مقترح حسب المسافة قابل للتعديل، واستقبال عروض السائقين مع التقييم والبيانات.",
          },
          {
            step: "03",
            title: "الاستلام وتوثيق الحالة",
            desc: "متابعة السائق والتواصل معه، ومراجعة وتوثيق حالة المنقولات بالصور قبل التحميل.",
          },
          {
            step: "04",
            title: "متابعة الرحلة المباشرة",
            desc: "تتبع الموقع المباشر وحالة الرحلة مع تسجيل الوصول كحالة منفصلة عن اكتمال التسليم.",
          },
          {
            step: "05",
            title: "التسليم بـ QR Code / OTP",
            desc: "توثيق التسليم بصورة ومسح QR Code (أو OTP كبديل) مع إمكانية الإبلاغ عن أي مشكلة.",
          },
          {
            step: "06",
            title: "الدفع بعد التسليم والتقييم",
            desc: "الدفع عبر المنصة (Paymob) بعد تأكيد التسليم، وتقييم السائق من سجل الرحلات بدون محفظة داخلية في الـ MVP.",
          },
        ],
        decisionsTitle: "أهم قرارات تصميم المنتج والـ Admin Dashboard",
        decisions: [
          "فصل حالة التسليم عن حالة الدفع عشان فشل المعاملة ما يغيّرش حقيقة إن الحمولة اتسلّمت.",
          "توحيد حالات الرحلة بين العميل والسائق والإدارة عشان كل طرف يشوف نفس المرحلة.",
          "استخدام Bottom Sheets و Modals للحالات البسيطة بدل زيادة عدد الشاشات.",
          "لوحة تحكم ويب شاملة (8 أقسام: لوحة التحكم، الرحلات، السائقون، العملاء، النزاعات، المدفوعات، التقارير، الإعدادات).",
        ],
        brandTitle: "الهوية البصرية (Brand Identity & RTL System)",
        mobileTitle: "شاشات تطبيق الموبايل",
        moreCount: "+90",
        moreLabel: "شاشة موبايل ولوحة تحكم",
        dashboardTitle: "معاينة لوحة تحكم الإدارة (Admin Dashboard)",
      }
    : {
        back: "Back to Portfolio",
        title: "WEDI (وِدي) — On-Demand Moving Platform",
        subtitle:
          "Built from scratch: Naming, Logo & Full Brand Identity + Business Model & Strategy + 90+ Mobile & Admin Screens",
        badges: ["Freelance Startup", "Product Designer & Front-End Developer", "+90 Screens", "Brand Identity", "Business Model"],
        caseStudyTitle: "Full Case Study Coming Soon",
        caseStudyBody:
          "The founder came with only an idea — no name, no logo, no brand colors, and no business model. I crafted the full Brand Identity (naming WEDI, logo, colors, RTL typography), designed the Business Model & Strategy, and delivered 90+ Mobile & Admin Dashboard screens. The full Behance Case Study is currently being finalized and will be published soon.",
        ideaTitle: "Project Vision & The Problem Solved",
        ideaP1:
          "WEDI is an on-demand moving platform connecting people who need to move furniture, goods, or personal items with verified pickup-truck drivers. Customers set pickup and drop-off points, describe the cargo, receive driver bids, and choose the best offer.",
        ideaP2:
          "Beyond booking a truck, WEDI ensures customers know who they're moving with, how much they'll pay, and documents item condition with photos before pickup and at delivery to prevent disputes.",
        roleTitle: "My Role (Product Designer & Front-End Developer)",
        roleBullets: [
          "Created the brand name (WEDI), logo, and full Brand Identity (Tajawal RTL-first typography & color system).",
          "Defined the Business Model, product strategy, and competitor benchmarking (including Nakla).",
          "Scoped the MVP clearly, separating core launch features from future phases.",
          "Designed Information Architecture and end-to-end User Flows for Customer, Driver, and Admin.",
          "Handled real-world edge cases: cancellations, Paymob payment failures, and cargo disputes.",
          "Delivered 90+ high-fidelity screens (Mobile App + Web Admin) and developed Front-End interfaces.",
        ],
        usersTitle: "Core Users & MVP Scope",
        users: [
          {
            role: "Customer",
            need: "Requests a pickup truck, compares driver bids, tracks live progress, and verifies cargo safety.",
          },
          {
            role: "Driver",
            need: "Receives matching orders, submits bids, documents delivery via QR/OTP, and tracks earnings.",
          },
          {
            role: "Admin",
            need: "Verifies driver documents, monitors live trips & payouts, and resolves cargo disputes.",
          },
        ],
        journeyTitle: "Customer Journey (6 Clear Stages)",
        journeySteps: [
          {
            step: "01",
            title: "Create Moving Request",
            desc: "Single-screen pickup/drop-off setup, cargo photos & details, plus prohibited items confirmation.",
          },
          {
            step: "02",
            title: "Smart Pricing & Driver Bids",
            desc: "Distance-based suggested price (adjustable) with transparent driver bids, profiles, and ratings.",
          },
          {
            step: "03",
            title: "Pickup & Condition Proof",
            desc: "Live driver arrival tracking, chat/call, and photo verification of items before loading.",
          },
          {
            step: "04",
            title: "Live Trip Tracking",
            desc: "Real-time map & status tracking with arrival logged separately from final delivery.",
          },
          {
            step: "05",
            title: "QR / OTP Delivery Confirmation",
            desc: "Driver captures delivery photo and scans customer QR Code (with OTP fallback) or logs issues.",
          },
          {
            step: "06",
            title: "Post-Delivery Payment & Rating",
            desc: "Paymob-integrated payment triggered after delivery confirmation, plus driver rating & history.",
          },
        ],
        decisionsTitle: "Key Product Decisions & Admin Dashboard",
        decisions: [
          "Decoupled delivery state from payment state so a failed transaction never invalidates confirmed delivery.",
          "Unified trip states across Customer, Driver, and Admin so every party sees the exact same stage.",
          "Used Bottom Sheets & Modals for quick actions instead of bloating screen count.",
          "8-module Web Admin Dashboard (Overview, Trips, Drivers, Customers, Disputes, Payments, Reports, Settings).",
        ],
        brandTitle: "Brand Identity & Visual System",
        mobileTitle: "Mobile App UI Screens",
        moreCount: "+90",
        moreLabel: "Mobile & Dashboard Screens",
        dashboardTitle: "Admin Dashboard Preview",
      };

  return (
    <div className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] py-20 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 dark:text-cyan-500 dark:hover:text-cyan-400 mb-8 transition-colors font-semibold"
        >
          <BackArrow />
          <span>{content.back}</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm dark:shadow-none"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center gap-3 mb-8 border-b border-slate-200 dark:border-white/10 pb-8">
            <h1 className="w-full text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {content.title}
            </h1>
            <div className="flex flex-wrap gap-2 mt-1">
              {content.badges.map((badge, idx) => (
                <span
                  key={badge}
                  className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold border ${
                    idx === 0
                      ? "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30"
                      : idx === 1
                      ? "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30"
                      : "bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30"
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
            <h2 className="w-full text-base sm:text-lg text-sky-700 dark:text-cyan-400 mt-2 font-medium leading-relaxed">
              {content.subtitle}
            </h2>
          </div>

          {/* Cover Image (Full Natural Aspect Ratio) */}
          <div className="w-full rounded-2xl overflow-hidden mb-10 shadow-[0_0_30px_rgba(255,104,53,0.12)] border border-slate-200 dark:border-white/10 bg-[#F2F4F8] dark:bg-slate-900">
            <img
              src="/Wady/cover.png"
              alt="WEDI Cover"
              className="w-full h-auto block"
            />
          </div>

          {/* Case Study Notice */}
          <div className="bg-gradient-to-r from-amber-500/10 to-transparent border-s-4 border-amber-500 rounded-e-xl p-5 sm:p-6 mb-12 flex items-start gap-4">
            <FaClock className="text-amber-600 dark:text-yellow-400 text-2xl flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-amber-700 dark:text-yellow-400 font-bold text-lg sm:text-xl mb-2">
                {content.caseStudyTitle}
              </h3>
              <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {content.caseStudyBody}
              </p>
            </div>
          </div>

          {/* Project Idea & Problem */}
          <div className="mb-12 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white border-s-4 border-[#FF6835] ps-4">
              {content.ideaTitle}
            </h3>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              {content.ideaP1}
            </p>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              {content.ideaP2}
            </p>
          </div>

          {/* My Role */}
          <div className="mb-12 rounded-2xl bg-[#F4F7FB] dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {content.roleTitle}
            </h3>
            <ul className="space-y-2.5">
              {content.roleBullets.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-gray-300 leading-relaxed"
                >
                  <FaCheckCircle className="text-[#FF6835] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3 Core Users */}
          <div className="mb-12">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-5 border-s-4 border-sky-600 dark:border-cyan-500 ps-4">
              {content.usersTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {content.users.map((u) => (
                <div
                  key={u.role}
                  className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0c1228] border border-slate-200 dark:border-white/10 p-5 space-y-2"
                >
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {u.role}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                    {u.need}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 6-Step Customer Journey */}
          <div className="mb-12">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-5 border-s-4 border-[#6C63FF] ps-4">
              {content.journeyTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.journeySteps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0c1228] border border-slate-200 dark:border-white/10 p-4 space-y-1.5"
                >
                  <span
                    dir="ltr"
                    className="inline-block text-xs font-mono font-bold text-[#FF6835]"
                  >
                    {st.step}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {st.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Identity Colors */}
          <div className="mb-12">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-5 border-s-4 border-[#FF6835] ps-4">
              {content.brandTitle}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {BRAND_COLORS.map((c) => (
                <div
                  key={c.hex}
                  className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0c1228] border border-slate-200 dark:border-white/10 p-3 flex flex-col gap-2"
                >
                  <div
                    className="w-full h-12 rounded-xl border border-black/10 dark:border-white/10"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span
                    dir="ltr"
                    className="text-xs font-mono font-bold text-slate-900 dark:text-white"
                  >
                    {c.hex}
                  </span>
                  <span className="text-[11px] text-slate-600 dark:text-gray-400">
                    {isAr ? c.nameAr : c.nameEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Decisions */}
          <div className="mb-12 rounded-2xl bg-[#F4F7FB] dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {content.decisionsTitle}
            </h3>
            <ul className="space-y-2.5">
              {content.decisions.map((d, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-gray-300 leading-relaxed"
                >
                  <span className="text-[#6C63FF] font-bold mt-0.5">•</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile UI Screens Preview (Aman Style with +90 More) */}
          <div className="space-y-8 mb-14">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white border-s-4 border-sky-600 dark:border-cyan-500 ps-4">
              {content.mobileTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOBILE_SCREENS.map((screen, index) => {
                const isLast = index === MOBILE_SCREENS.length - 1;
                return (
                  <motion.div
                    key={screen.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative group"
                  >
                    <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl aspect-[9/19] relative overflow-hidden flex items-center justify-center border border-slate-200 dark:border-white/10 shadow-lg group-hover:border-[#FF6835]/60 transition-colors">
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
                        <div className="absolute inset-0 bg-black/65 backdrop-blur-sm flex flex-col items-center justify-center z-10 px-4 text-center">
                          <span
                            dir="ltr"
                            className="text-5xl font-extrabold text-white drop-shadow-lg mb-2"
                          >
                            {content.moreCount}
                          </span>
                          <span className="text-base sm:text-lg font-bold text-[#FF6835]">
                            {content.moreLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Admin Dashboard Preview */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white border-s-4 border-[#6C63FF] ps-4">
              {content.dashboardTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DASHBOARD_SCREENS.map((screen, index) => (
                <motion.div
                  key={screen.src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-100 dark:bg-slate-800 rounded-2xl aspect-[16/10] relative overflow-hidden border border-slate-200 dark:border-white/10 shadow-md group"
                >
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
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
