import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, Moon, Sun } from "lucide-react";
import { useLang } from "../lib/LangContext.jsx";

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState("light");
  const [showLang, setShowLang] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setShowLang(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const navLinks = [
    { path: "/", label: t("nav.home") },
    { path: "/about", label: t("nav.about") },
    { path: "/contact", label: t("nav.contact") },
  ];

  return (
    <nav className={`navbar ${isScrolled || isOpen ? "scrolled" : ""} ${isOpen ? "open" : ""}`}>
      <div className="container">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <img src="/logo.jpeg" alt="ARD Logo" />
          </Link>

          {/* Desktop Nav */}
          <div className="navbar-desktop">
            <div className="nav-links">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="nav-actions">
              <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
                {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              </button>

              <div className="lang-dropdown" ref={langRef}>
                <button className="icon-btn" onClick={() => setShowLang(!showLang)} title="Language">
                  <Globe size={16} />
                </button>
                {showLang && (
                  <div className="lang-menu">
                    {["en", "hi", "ur"].map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLang(l); setShowLang(false); }}
                        style={{ fontWeight: lang === l ? 600 : 400 }}
                      >
                        {l === "en" ? "English" : l === "hi" ? "हिन्दी" : "اردو"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="mobile-actions">
            <button className="icon-btn" onClick={toggleTheme}>
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button className="icon-btn" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${isOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={`mobile-nav-link ${location.pathname === link.path ? "active" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <div className="mobile-lang">
          <span>Language:</span>
          {["en", "hi", "ur"].map((l) => (
            <button key={l} className="lang-btn" onClick={() => { setLang(l); setIsOpen(false); }}
              style={{ fontWeight: lang === l ? 700 : 400 }}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
