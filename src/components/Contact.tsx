"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  return (
    <section id="contact" className="py-20 px-6 md:px-12 bg-[var(--color-neo-purple)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white drop-shadow-[4px_4px_0_var(--color-neo-black)]">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white p-6 neo-border neo-shadow flex items-center gap-6 hover:bg-[var(--color-neo-yellow)] transition-colors">
              <div className="bg-[var(--color-neo-pink)] text-white p-4 neo-border">
                <MapPin size={32} />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase mb-1">{t.location}</h3>
                <p className="font-bold text-lg">Pontianak, Indonesia</p>
              </div>
            </div>

            <div className="bg-white p-6 neo-border neo-shadow flex items-center gap-6 hover:bg-[var(--color-neo-yellow)] transition-colors">
              <div className="bg-[var(--color-neo-blue)] text-white p-4 neo-border">
                <Mail size={32} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-black uppercase mb-1">{t.email}</h3>
                <a href="mailto:arilapriyandi@email.com" className="font-bold text-sm sm:text-base md:text-lg hover:underline break-words">
                  arilapriyandi@email.com
                </a>
              </div>
            </div>

            <div className="bg-white p-6 neo-border neo-shadow flex items-center gap-6 hover:bg-[var(--color-neo-yellow)] transition-colors">
              <div className="bg-[var(--color-neo-green)] text-white p-4 neo-border">
                <Phone size={32} />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase mb-1">{t.phone}</h3>
                <p className="font-bold text-lg">+62 812 3456 7890</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              action="https://formspree.io/f/your_form_id"
              method="POST"
              className="bg-white p-8 neo-border neo-shadow flex flex-col gap-6"
            >
              <div>
                <label className="block text-lg font-bold uppercase mb-2">{t.formName}</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-[var(--color-neo-bg)] p-4 font-medium border-4 border-[var(--color-neo-black)] focus:outline-none focus:bg-[var(--color-neo-yellow)] transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-lg font-bold uppercase mb-2">{t.formEmail}</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-[var(--color-neo-bg)] p-4 font-medium border-4 border-[var(--color-neo-black)] focus:outline-none focus:bg-[var(--color-neo-yellow)] transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-lg font-bold uppercase mb-2">{t.formSubject}</label>
                <input
                  type="text"
                  name="subject"
                  required
                  className="w-full bg-[var(--color-neo-bg)] p-4 font-medium border-4 border-[var(--color-neo-black)] focus:outline-none focus:bg-[var(--color-neo-yellow)] transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label className="block text-lg font-bold uppercase mb-2">{t.formMessage}</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-[var(--color-neo-bg)] p-4 font-medium border-4 border-[var(--color-neo-black)] focus:outline-none focus:bg-[var(--color-neo-yellow)] transition-colors resize-none"
                  placeholder="Hello Aril, I would like to discuss..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--color-neo-green)] text-white font-black text-xl uppercase py-4 neo-border neo-shadow hover:neo-shadow-hover hover:bg-[var(--color-neo-blue)] transition-all flex items-center justify-center gap-2 group"
              >
                <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                {t.send}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
