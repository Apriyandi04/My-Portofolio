"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GitBranch, Star, Activity, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [from, to, duration]);

  return <span>{count}</span>;
}

export default function GithubStats() {
  const [startCounting, setStartCounting] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].github;

  const stats = [
    { label: t.repos, value: 7, icon: GitBranch, color: "bg-white", textColor: "text-black" },
    { label: t.stars, value: 6, icon: Star, color: "bg-[var(--color-neo-yellow)]", textColor: "text-black" },
    { label: t.contribs, value: 12, icon: Activity, color: "bg-[var(--color-neo-green)]", textColor: "text-black" },
    { label: t.followers, value: 10, icon: Users, color: "bg-[var(--color-neo-purple)]", textColor: "text-white" }
  ];

  return (
    <section id="github" className="py-20 px-6 md:px-12 bg-[var(--color-neo-bg)] border-t-8 border-[var(--color-neo-black)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase text-black inline-block bg-white px-6 py-2 neo-border neo-shadow">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onViewportEnter={() => setStartCounting(true)}
                transition={{ delay: index * 0.1 }}
                className={`${stat.color} ${stat.textColor} p-6 neo-border neo-shadow transition-all hover:neo-shadow-hover hover:-translate-y-2`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold uppercase">{stat.label}</h3>
                  <Icon size={32} />
                </div>
                <div className="text-5xl font-black">
                  {startCounting ? <Counter from={0} to={stat.value} /> : "0"}
                  {stat.label === t.contribs && "+"}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mock Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-6 md:p-8 neo-border neo-shadow"
        >
          <h3 className="text-2xl font-black uppercase mb-6 border-b-4 border-[var(--color-neo-black)] pb-2 inline-block">
            {t.graph}
          </h3>
          <div className="w-full overflow-x-auto pb-4">
            <div className="flex gap-1 min-w-[800px]">
              {[...Array(52)].map((_, col) => (
                <div key={col} className="flex flex-col gap-1">
                  {[...Array(7)].map((_, row) => {
                    const intensity = ((col * 7 + row) * 13 % 100) / 100;
                    let bgColor = "bg-gray-200";
                    if (intensity > 0.8) bgColor = "bg-[#216e39]";
                    else if (intensity > 0.6) bgColor = "bg-[#30a14e]";
                    else if (intensity > 0.4) bgColor = "bg-[#40c463]";
                    else if (intensity > 0.2) bgColor = "bg-[#9be9a8]";

                    return (
                      <div
                        key={`${col}-${row}`}
                        className={`w-4 h-4 md:w-5 md:h-5 rounded-sm ${bgColor} border border-gray-300 hover:border-black transition-colors`}
                        title="Contribution"
                      ></div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
