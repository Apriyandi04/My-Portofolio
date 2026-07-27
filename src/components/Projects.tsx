"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { ExternalLink, Code2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Projects() {
  const { lang } = useLanguage();
  const t = translations[lang].projects;

  const projectsData = [
    {
      title: "GILMAR IDEA",
      description: t.desc1,
      tech: ["React", "Laravel", "MySQL", "REST API"],
      color: "var(--color-neo-blue)",
    },
    {
      title: "DONGHUAWATCH",
      description: t.desc2,
      tech: ["Next.js", "API", "Tailwind", "Database"],
      color: "var(--color-neo-purple)",
    },
    {
      title: "SIPERU",
      description: t.desc3,
      tech: ["Laravel", "Bootstrap", "MySQL"],
      color: "var(--color-neo-green)",
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-[var(--color-neo-bg)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase inline-block bg-[var(--color-neo-yellow)] px-6 py-2 neo-border neo-shadow transform -rotate-2">
            {t.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-16 px-4"
          >
            {projectsData.map((project, idx) => (
              <SwiperSlide key={idx} className="h-auto">
                <div className="bg-white neo-border neo-shadow h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                  {/* Thumbnail Placeholder */}
                  <div 
                    className="h-48 border-b-4 border-[var(--color-neo-black)] flex items-center justify-center p-4"
                    style={{ backgroundColor: project.color }}
                  >
                    <span className="text-3xl font-black text-white transform -rotate-6 uppercase text-center block leading-none">
                      {project.title}
                    </span>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-black uppercase mb-3">{project.title}</h3>
                    <p className="font-medium text-lg mb-4 flex-grow">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((techItem, i) => (
                        <span key={i} className="bg-[var(--color-neo-pink)] text-white text-sm font-bold px-2 py-1 neo-border">
                          {techItem}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex flex-col xl:flex-row gap-3 mt-auto">
                      <a href="#" className="flex-1 bg-[var(--color-neo-blue)] text-white font-bold py-2 px-4 neo-border flex items-center justify-center gap-2 hover:bg-[var(--color-neo-yellow)] hover:text-black transition-colors">
                        <ExternalLink size={18} /> {t.liveDemo}
                      </a>
                      <a href="#" className="flex-1 bg-[var(--color-neo-bg)] text-black font-bold py-2 px-4 neo-border flex items-center justify-center gap-2 hover:bg-[var(--color-neo-black)] hover:text-white transition-colors">
                        <Code2 size={18} /> {t.source}
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: black;
          background-color: var(--color-neo-yellow);
          border: 4px solid black;
          width: 50px;
          height: 50px;
          border-radius: 0;
          box-shadow: 4px 4px 0px black;
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px;
          font-weight: bold;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background-color: var(--color-neo-pink);
          color: white;
        }
        .swiper-pagination-bullet {
          background-color: black;
          opacity: 1;
          width: 12px;
          height: 12px;
          border: 2px solid black;
        }
        .swiper-pagination-bullet-active {
          background-color: var(--color-neo-pink);
          transform: scale(1.5);
        }
      `}</style>
    </section>
  );
}
