"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

const skills = [
  "Bootstrap", "PHP", "MySQL", "Google Analytics", 
  "WordPress", "Cisco Networking", "Figma", "HTML", 
  "CSS", "JavaScript", "React", "Git", "GitHub"
];

export default function Skills() {
  const { lang } = useLanguage();
  const t = translations[lang].skills;

  return (
    <section id="skills" className="py-20 px-6 md:px-12 bg-[var(--color-neo-blue)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Highlighted Laravel Skill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="col-span-2 md:col-span-2 bg-[#FF2D20] text-white p-6 neo-border neo-shadow transition-all hover:neo-shadow-hover flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute -right-4 -bottom-4 text-9xl opacity-20 font-black">L</div>
            <span className="text-3xl font-black uppercase z-10">Laravel</span>
          </motion.div>

          {/* Other Skills */}
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[var(--color-neo-bg)] text-black p-4 neo-border neo-shadow-sm transition-all hover:neo-shadow hover:bg-[var(--color-neo-yellow)] flex items-center justify-center text-center font-bold text-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
