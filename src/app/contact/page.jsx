"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaBehance } from "react-icons/fa";
import { useApp } from "../../context/AppContext";
import { ArjunaButton } from "../../components/velox/arjuna-button/ArjunaButton";

export default function Contact() {
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [message, setMessage] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { t, isAr, isDark } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedService) {
      setErrorMsg(
        isAr ? "من فضلك اختر الخدمة المطلوبة." : "Please select a service."
      );
      return;
    }

    setSubmitting(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://train-bice-nine.vercel.app";
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: selectedService,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Request failed");
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setSelectedService("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        isAr
          ? `حصلت مشكلة أثناء الإرسال: ${err.message}`
          : `Failed to send message: ${err.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam && ["uiux", "frontend", "freelance", "consultation", "other"].includes(serviceParam)) {
      setSelectedService(serviceParam);
    }
  }, []);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <div
      id="contact"
      className="min-h-screen bg-[#F4F7FB] dark:bg-[#020618] text-slate-900 dark:text-white p-6 sm:p-10 relative transition-colors duration-300"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-xl z-50 flex items-center gap-3"
          >
            <span className="text-lg">✅</span>
            <span className="text-sm font-medium">{t.contact.toastSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title */}
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-transparent pb-10 bg-clip-text bg-gradient-to-r from-sky-600 to-blue-700 dark:from-cyan-400 dark:to-blue-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.25)] dark:drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
      >
        {t.contact.title}
        <span className="absolute left-1/2 -bottom-4 -translate-x-1/2 w-2/3 h-8 rounded-full blur-2xl bg-sky-400/20 dark:bg-cyan-400/20" />
      </motion.h1>

      <p className="text-center mb-10 text-slate-600 dark:text-gray-300 max-w-2xl mx-auto">
        {t.contact.subtitle}
      </p>

      <div className="flex flex-col md:flex-row gap-10 justify-center items-start">
        {/* Social Links */}
        <motion.div
          initial={{ x: isAr ? 50 : -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex md:flex-col flex-wrap gap-4 md:space-y-2 md:gap-0 mx-auto md:mx-0"
          dir="ltr"
        >
          <a
            href="https://github.com/mo-bahaa2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-400 transition"
          >
            <FaGithub size={22} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mohamed-bahaa-salah-b9a914275/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-400 transition"
          >
            <FaLinkedin size={22} /> LinkedIn
          </a>
          <a
            href="https://www.behance.net/mohamedbahaa40"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-400 transition"
          >
            <FaBehance size={22} /> Behance
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          ref={formRef}
          initial={{ x: isAr ? -50 : 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#0e1229] p-5 sm:p-6 rounded-2xl w-full max-w-md mx-auto md:mx-0 space-y-4 shadow-sm dark:shadow-lg border border-slate-200 dark:border-white/5"
        >
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.namePlaceholder}
            required
            className="w-full px-4 py-3 rounded-xl bg-[#EAF0F8] dark:bg-[#1b1e3a] text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 text-base outline-none border border-transparent focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:focus:ring-cyan-500 transition min-h-[46px]"
          />
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.contact.emailPlaceholder}
            required
            className="w-full px-4 py-3 rounded-xl bg-[#EAF0F8] dark:bg-[#1b1e3a] text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 text-base outline-none border border-transparent focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:focus:ring-cyan-500 transition min-h-[46px]"
          />

          {/* Service Selection Dropdown */}
          <div className="relative">
            <select
              name="service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              required
              className="absolute opacity-0 w-0 h-0 pointer-events-none"
            >
              <option value="" disabled>
                {t.contact.servicePlaceholder}
              </option>
              {t.contact.services
                .filter((s) => s.value !== "")
                .map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
            </select>

            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`w-full px-4 py-3 rounded-xl bg-[#EAF0F8] dark:bg-[#1b1e3a] text-slate-900 dark:text-white text-base outline-none cursor-pointer border transition flex justify-between items-center min-h-[46px] ${
                isDropdownOpen
                  ? "border-sky-500 ring-2 ring-sky-500/30 dark:border-cyan-500 dark:ring-cyan-500/50"
                  : "border-transparent hover:border-sky-400 dark:hover:border-cyan-500/50"
              }`}
            >
              <span
                className={
                  selectedService === ""
                    ? "text-slate-500 dark:text-gray-400"
                    : "text-slate-900 dark:text-white"
                }
              >
                {selectedService === ""
                  ? t.contact.servicePlaceholder
                  : t.contact.services.find((s) => s.value === selectedService)
                      ?.label}
              </span>
              <motion.svg
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="w-4 h-4 text-sky-600 dark:text-cyan-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </motion.svg>
            </div>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-50 w-full mt-2 bg-white dark:bg-[#1b1e3a] border border-slate-200 dark:border-cyan-500/30 rounded-xl shadow-xl overflow-hidden"
                >
                  {t.contact.services
                    .filter((s) => s.value !== "")
                    .map((service) => (
                      <div
                        key={service.value}
                        onClick={() => {
                          setSelectedService(service.value);
                          setIsDropdownOpen(false);
                        }}
                        className="px-4 py-3 text-sm sm:text-base text-slate-700 dark:text-gray-200 hover:bg-sky-50 dark:hover:bg-cyan-500/20 hover:text-sky-700 dark:hover:text-cyan-400 cursor-pointer transition-colors border-b border-slate-100 dark:border-white/5 last:border-b-0 min-h-[44px] flex items-center"
                      >
                        {service.label}
                      </div>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.messagePlaceholder}
            rows="5"
            required
            className="w-full px-4 py-3 rounded-xl bg-[#EAF0F8] dark:bg-[#1b1e3a] text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 text-base outline-none border border-transparent focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:focus:ring-cyan-500 transition resize-none"
          />

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3 py-2">
              {errorMsg}
            </p>
          )}

          <div dir="ltr" className="flex justify-center pt-1">
            <ArjunaButton
              label={
                submitting
                  ? isAr
                    ? "جاري الإرسال..."
                    : "Sending..."
                  : t.contact.submit
              }
              hoverLabel={isAr ? "يلا نتكلم!" : "LET'S TALK!"}
              accessibleLabel={t.contact.submit}
              avatarSrc="/me.png"
              disabled={submitting}
              onClick={() => formRef.current?.requestSubmit()}
              style={{
                "--arjuna-pill-width": "270px",
                "--arjuna-pill-height": "58px",
                "--vx-action-bg": isDark ? "#0891b2" : "#0284c7",
                "--vx-action-text": "#ffffff",
                "--vx-font-body": isAr
                  ? "var(--font-cairo), sans-serif"
                  : "var(--font-geist-sans), sans-serif",
              }}
            />
          </div>
        </motion.form>
      </div>
    </div>
  );
}
