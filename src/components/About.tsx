"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Mail, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-[var(--color-neo-pink)] text-black border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Side: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="bg-white p-4 pb-12 neo-border neo-shadow-hover transform -rotate-6 hover:rotate-0 transition-transform duration-300 w-72 md:w-96">
              <div className="w-full h-64 md:h-80 neo-border overflow-hidden relative">
                <Image
                  src={`${process.env.NODE_ENV === 'production' ? '/My-Portofolio' : ''}/profile.jpeg`}
                  alt="Foto Profil Aril Apriyandi Wibowo"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
              <p className="text-center font-bold text-2xl mt-4 font-heading uppercase">Aril Apriyandi Wibowo</p>
            </div>
          </motion.div>

          {/* Right Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 bg-white p-8 md:p-12 neo-border neo-shadow"
          >
            <h2 className="text-5xl md:text-6xl font-black uppercase text-[var(--color-neo-purple)] underline decoration-8 decoration-black underline-offset-8">
              {t.title}
            </h2>

            <p className="text-lg md:text-xl font-medium border-l-8 border-[var(--color-neo-blue)] pl-4">
              {t.desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-[var(--color-neo-bg)] p-4 neo-border flex items-center gap-4 hover:bg-[var(--color-neo-yellow)] transition-colors">
                <div className="bg-[var(--color-neo-blue)] p-2 neo-border text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold opacity-70">{t.location}</p>
                  <p className="font-bold">{t.locationVal}</p>
                </div>
              </div>

              <div className="bg-[var(--color-neo-bg)] p-4 neo-border flex items-center gap-4 hover:bg-[var(--color-neo-yellow)] transition-colors">
                <div className="bg-[var(--color-neo-green)] p-2 neo-border text-white">
                  <Mail size={24} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold opacity-70">{t.email}</p>
                  <a href="mailto:arilapriyandi@email.com" className="font-bold hover:underline break-words text-sm sm:text-base">
                    arilapriyandi@email.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a href="#contact" className="inline-flex items-center gap-2 bg-[var(--color-neo-yellow)] text-black px-8 py-4 font-black text-xl uppercase neo-border neo-shadow transition-all hover:neo-shadow-hover hover:bg-[var(--color-neo-green)] hover:text-white group">
                {t.hireMe}
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
