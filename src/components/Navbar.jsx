import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import logo from "../assets/LOGO.webp";
import VoiceNav from "./VoiceNav";

const ResumeLink = ({ className }) => (
  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={className}>
    Resume
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const focusRing =
  "rounded focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-accent";

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    // The edge shows only once the page runs underneath.
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-20 bg-background border-b transition-colors duration-200 ${
        scrolled || menuOpen ? "border-[#d8dee8]" : "border-transparent"
      }`}
    >
      <div className={`${styles.paddingX} flex items-center justify-between h-16 max-w-[90rem] mx-auto`}>
        <Link
          to="/"
          aria-label="Ishan Apte, back to top"
          className={focusRing}
          onClick={() => {
            closeMenu();
            window.scrollTo({ top: 0 });
          }}
        >
          <img src={logo} alt="" width="36" height="36" className="w-9 h-9 object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map(({ title, href }) => (
            <a key={href} href={href} className={`text-text-primary hover:text-accent transition-colors ${focusRing}`}>
              {title}
            </a>
          ))}
          <ResumeLink className={`text-text-primary hover:text-accent transition-colors ${focusRing}`} />
          {pathname === "/" && <VoiceNav />}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="phone-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden flex items-center justify-center w-11 h-11 -mr-2.5 text-text-primary ${focusRing}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div id="phone-menu" className={`${styles.paddingX} md:hidden flex flex-col items-start pb-4`}>
          {navLinks.map(({ title, href }) => (
            <a key={href} href={href} onClick={closeMenu} className={`w-full py-2.5 text-lg text-text-primary ${focusRing}`}>
              {title}
            </a>
          ))}
          <ResumeLink className={`w-full py-2.5 text-lg text-text-primary ${focusRing}`} />
          {pathname === "/" && <VoiceNav onNavigate={closeMenu} />}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
