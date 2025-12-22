import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import Logo from "../assets/Logo.svg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Startups", id: "startups" },
    { name: "About", path: "/about" },
    { name: "Vision", id: "vision" },
    { name: "FAQ", id: "faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div
        className={`max-w-6xl mx-auto mt-2 md:mt-4 flex items-center justify-between px-4 md:px-6 py-2 md:py-3 rounded-full border backdrop-blur-xl transition-all duration-500 ${scrolled
          ? "bg-[var(--navbar-bg)] border-[var(--color-primary)]/20 shadow-lg"
          : "bg-[var(--navbar-bg)] border-[var(--color-primary)]/10"
          }`}
      >
        <Link to="/" className="flex items-center gap-2 md:gap-3">
          <img src={Logo} alt="StartupLift" className="w-7 h-7 md:w-9 md:h-9" />
          <span className="text-base md:text-lg font-black tracking-tight">
            Startup<span className="text-cyan-500">Lift</span>
          </span>
        </Link>

        <ul className="hidden md:flex gap-6 lg:gap-8 text-sm font-black uppercase tracking-widest leading-none">
          {navLinks.map((l) => (
            <li key={l.name} className="relative group">
              {l.path ? (
                <Link to={l.path} className="hover:text-cyan-400 transition-colors">
                  {l.name}
                </Link>
              ) : (
                <a href={`#${l.id}`} onClick={(e) => handleNavClick(e, l.id)} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {l.name}
                </a>
              )}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-500 group-hover:w-full transition-all" />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link
            to={user ? "/dashboard" : "/signup"}
            className="hidden md:flex items-center gap-2 border px-3 lg:px-4 py-1.5 rounded-full hover:bg-[var(--color-primary)]/10 transition-colors text-sm"
          >
            <User size={15} />
            {user ? "Dashboard" : "Create Account"}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full hover:bg-[var(--color-primary)]/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 bg-[var(--navbar-bg)] backdrop-blur-xl border border-[var(--color-primary)]/20 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-5 duration-300">
          <ul className="py-4">
            {navLinks.map((l) => (
              <li key={l.name}>
                {l.path ? (
                  <Link
                    to={l.path}
                    className="block px-6 py-3 text-[var(--navbar-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] transition-colors font-black uppercase tracking-widest text-xs"
                  >
                    {l.name}
                  </Link>
                ) : (
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => handleNavClick(e, l.id)}
                    className="block px-6 py-3 text-[var(--navbar-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] transition-colors font-black uppercase tracking-widest text-xs"
                  >
                    {l.name}
                  </a>
                )}
              </li>
            ))}
            <li className="border-t border-[var(--color-primary)]/10 mt-2 pt-2">
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="flex items-center gap-2 px-6 py-3 text-[var(--navbar-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] transition-colors font-medium"
              >
                <User size={18} />
                {user ? "Dashboard" : "Create Account"}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
