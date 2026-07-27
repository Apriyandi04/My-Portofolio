"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/context/translations";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang].nav;

  const navLinks = [
    { name: t.home, href: "#home" },
    { name: t.about, href: "#about" },
    { name: t.projects, href: "#projects" },
    { name: t.skills, href: "#skills" },
    { name: t.certificates, href: "#certificates" },
    { name: t.testimonials, href: "#testimonials" },
    { name: t.github, href: "#github" },
    { name: t.contact, href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[var(--color-neo-bg)] neo-border border-b-8 border-x-0 border-t-0 border-[var(--color-neo-black)] py-4 px-6 md:px-12 flex justify-between items-center neo-shadow">
      {/* Logo */}
      <a href="#home">
        <div className="bg-[var(--color-neo-yellow)] neo-border p-2 font-bold text-xl uppercase transform -rotate-2 hover:rotate-0 transition-transform neo-shadow-sm neo-shadow-hover">
          AAW
        </div>
      </a>

      {/* Desktop Menu */}
      <div className="hidden lg:flex gap-4 font-bold text-base uppercase">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:bg-[var(--color-neo-pink)] hover:text-white px-3 py-1 neo-border border-transparent hover:border-[var(--color-neo-black)] transition-all hover:neo-shadow-sm"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleLang}
          className="bg-[var(--color-neo-blue)] text-white font-bold px-4 py-2 neo-border neo-shadow-sm neo-shadow-hover transition-all uppercase"
        >
          {lang}
        </button>
        
        {/* Mobile Toggle */}
        <button
          className="lg:hidden bg-[var(--color-neo-pink)] p-2 neo-border neo-shadow-sm text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[var(--color-neo-bg)] neo-border border-x-0 border-t-0 p-6 flex flex-col gap-4 lg:hidden neo-shadow">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-bold text-xl hover:bg-[var(--color-neo-yellow)] px-4 py-2 neo-border transition-all uppercase"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
