"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

const ChainLink = () => (
  <div className="w-3 h-8 border-4 border-[var(--color-neo-black)] rounded-full -mt-2 first:mt-0 bg-gray-200 shadow-inner"></div>
);

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section id="home" className="min-h-[85vh] flex flex-col items-center justify-center pt-20 pb-20 px-6 md:px-12 overflow-hidden bg-[var(--color-neo-yellow)] border-b-8 border-[var(--color-neo-black)] relative">

      {/* The Hanging Banner System */}
      <div className="relative w-full max-w-5xl flex flex-col items-center mt-8">

        {/* Hello Text */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-30 text-2xl md:text-3xl font-black uppercase mb-8 text-center tracking-widest -top-12"
        >
          {t.hello}
        </motion.h2>

        <motion.div
          initial={{ y: -150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="relative z-10 w-full flex justify-center"
        >
          {/* Chains Hanging from Top Menu Bar */}
          <div className="absolute left-[15%] md:left-[20%] bottom-full h-[1000px] flex flex-col items-center justify-end -mb-4 z-0">
            {[...Array(20)].map((_, i) => <ChainLink key={i} />)}
          </div>
          <div className="absolute right-[15%] md:right-[20%] bottom-full h-[1000px] flex flex-col items-center justify-end -mb-4 z-0">
            {[...Array(20)].map((_, i) => <ChainLink key={i} />)}
          </div>

          {/* Banner Graphics Container */}
          <div className="relative inline-block mt-4">

            {/* Background Decorative Boxes (Green, Blue, etc.) */}
            <div className="absolute top-full -mt-18 right-[10%] md:right-[24%] w-28 md:w-36 h-12 md:h-24 bg-[var(--color-neo-blue)] neo-border z-0"></div>
            <div className="absolute top-full -mt-16 left-[15%] md:left-[50%] w-20 md:w-26 h-6 md:h-16 bg-[var(--color-neo-green)] neo-border z-0"></div>

            {/* Main White Banner Name Tag */}
            <div className="bg-white px-6 py-6 md:px-16 md:py-8 neo-border neo-shadow text-center transform -rotate-1 relative z-10 w-full max-w-[90vw] -top-16">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none whitespace-nowrap">
                ARIL APRIYANDI<br className="sm:hidden" /> WIBOWO
              </h1>
            </div>

            {/* Pink Role Badge (Hanging off the bottom) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 bg-[var(--color-neo-pink)] text-white px-8 md:px-12 py-3 md:py-4 neo-border neo-shadow text-xl md:text-3xl font-black uppercase transform rotate-2 z-20 whitespace-nowrap"
            >
              {t.role}
            </motion.div>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 mt-24 md:mt-32 relative z-20 w-full"
        >
          <a href="#projects" className="bg-[var(--color-neo-blue)] text-white px-6 md:px-10 py-4 font-black text-lg md:text-xl uppercase neo-border neo-shadow transition-all hover:neo-shadow-hover hover:bg-[var(--color-neo-yellow)] hover:text-black">
            {t.viewWork}
          </a>
          <a href="https://wa.me/628123456789112" target="_blank" rel="noreferrer" className="bg-[var(--color-neo-green)] text-black px-6 md:px-10 py-4 font-black text-lg md:text-xl uppercase flex items-center justify-center gap-3 neo-border neo-shadow transition-all hover:neo-shadow-hover hover:bg-[var(--color-neo-pink)] hover:text-white">
            <MessageCircle size={24} />
            {t.chatWa}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
