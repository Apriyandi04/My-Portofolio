"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

const certificates = [
  {
    name: "Desain Grafis Muda",
    issuer: "Politeknik Negeri Pontianak",
    year: "2025",
    color: "var(--color-neo-blue)",
    image: "/sertifikat1.jpeg",
  },
  {
    name: "Junior Web Developer",
    issuer: "BNSP",
    year: "2023",
    color: "var(--color-neo-purple)",
    image: "/sertifikat_jwd.jpeg", // Gunakan placeholder atau gambar asli jika ada
  },
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2022",
    color: "var(--color-neo-green)",
    image: "/sertifikat_ccna.jpeg", // Gunakan placeholder atau gambar asli jika ada
  }
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<typeof certificates[0] | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang].certificates;

  return (
    <section id="certificates" className="py-20 px-6 md:px-12 bg-[var(--color-neo-yellow)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Title Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase text-black inline-block bg-white px-12 py-4 neo-border neo-shadow">
            {t.title}
          </h2>
        </motion.div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white neo-border flex flex-col hover:-translate-y-2 transition-all duration-300 neo-shadow hover:neo-shadow-hover overflow-hidden"
            >
              <div
                className="aspect-[4/3] w-full border-b-4 border-[var(--color-neo-black)] flex flex-col items-center justify-center p-2 relative overflow-hidden bg-white group"
              >
                <div className="w-full h-full relative border-2 border-black bg-white overflow-hidden">
                  {cert.image ? (
                    <Image
                      src={`${process.env.NODE_ENV === 'production' ? '/My-Portofolio' : ''}${cert.image}`}
                      alt={cert.name || "Certificate"}
                      fill
                      className="object-contain p-2 grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <Award size={48} className="text-black mb-2" />
                      <span className="text-xl font-black text-black text-center uppercase block">
                        {cert.issuer}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button directly below the image */}
              <button
                onClick={() => setSelectedCert(cert)}
                className="w-full py-4 font-black text-white uppercase text-xl transition-all hover:bg-black hover:text-white"
                style={{ backgroundColor: cert.color }}
              >
                {t.details}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal / Details Popup */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white neo-border neo-shadow max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-8"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 bg-[var(--color-neo-pink)] text-white p-2 neo-border hover:bg-[var(--color-neo-yellow)] hover:text-black transition-colors z-50"
              >
                <X size={11} />
              </button>

              <div className="text-center mt-4">
                <div
                  className="max-w-[565px] mx-auto aspect-[4/3] border-4 border-[var(--color-neo-black)] mb-6 flex items-center justify-center relative overflow-hidden bg-white"
                >
                  {selectedCert.image ? (
                    <Image
                      src={`${process.env.NODE_ENV === 'production' ? '/My-Portofolio' : ''}${selectedCert.image}`}
                      alt={selectedCert.name}
                      fill
                      className="object-contain p-4"
                    />
                  ) : (
                    <>
                      <Award size={80} className="text-black opacity-30" />
                      <span className="absolute text-3xl font-black text-black uppercase">{selectedCert.issuer}</span>
                    </>
                  )}
                </div>
                <h3 className="text-3xl font-black uppercase mb-2">{selectedCert.name}</h3>
                <p className="text-xl font-bold bg-[var(--color-neo-yellow)] inline-block px-4 py-1 neo-border">
                  {t.issuedBy}: {selectedCert.issuer} ({selectedCert.year})
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
