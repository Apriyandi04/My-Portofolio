"use client";

import { motion } from "framer-motion";
import { Star, UserCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

export default function Testimonials() {
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;

  const testimonialsData = [
    {
      text: t.t1,
      name: "Andi Saputra",
      role: "Project Manager"
    },
    {
      text: t.t2,
      name: "Budi Santoso",
      role: "Creative Director"
    },
    {
      text: t.t3,
      name: "Citra Lestari",
      role: "Startup Founder"
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 bg-[var(--color-neo-pink)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase text-black drop-shadow-[4px_4px_0_var(--color-neo-white)] bg-[var(--color-neo-yellow)] inline-block px-8 py-4 neo-border transform rotate-2">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 neo-border neo-shadow transition-all duration-300 relative"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6 text-[var(--color-neo-yellow)] drop-shadow-[1px_1px_0_black]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-xl font-bold mb-8 italic">&quot;{testi.text}&quot;</p>
              
              <div className="flex items-center gap-4 mt-auto border-t-4 border-dashed border-[var(--color-neo-black)] pt-6">
                <div className="bg-[var(--color-neo-blue)] rounded-full text-white">
                  <UserCircle2 size={50} />
                </div>
                <div>
                  <h4 className="font-black text-xl uppercase">{testi.name}</h4>
                  <p className="font-bold text-gray-500">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
