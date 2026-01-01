import { Link, useLocation } from "react-router";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  QrCode,
  Home,
  Palette,
  Info,
  Sun,
  Moon,
} from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  // Initialiser le thème au chargement
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
    document.body.setAttribute("data-theme", "light");
    setIsDarkMode(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    if (newDarkMode) {
      localStorage.theme = "dark";
    } else {
      localStorage.theme = "light";
    }
    document.documentElement.classList.toggle("dark", newDarkMode);
  };

  // Fermer le menu en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const isActive = (path) => location.pathname === path;

  const navLinkClasses = (path) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? "bg-[#D17842] text-white shadow-md"
        : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;



  return (
    <>
      {/* <header className=""> */}
      <nav className="sticky md:top-4 top-0 z-50">
        <div className="max-w-6xl bg-white/80 dark:bg-gray-900/80 backdrop-blur md:border md:border-[#D17842] md:rounded-2xl px-4 mx-auto flex h-16 items-center justify-between">
          {/* Logo et nom */}
          <Link
            to="/"
            className="flex items-center text-gray-900 dark:text-white text-lg md:text-2xl font-bold hover:text-[#D17842] dark:hover:text-[#E89563] transition-colors"
          >
            <img
              src="/assets/logoMCN.png"
              alt="Logo Musée des Civilisations Noires"
              className="h-8 w-8 mr-3"
            />
            <span className="hidden md:inline">Musée 2.0</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className={navLinkClasses("/")}>
              Accueil
            </Link>
            <Link to="/collections" className={navLinkClasses("/collections")}>
              Collections
            </Link>
            <Link to="/about" className={navLinkClasses("/about")}>
              À propos
            </Link>
            <Link
              to="/scan"
              className="ml-2 px-5 py-2 rounded-lg text-sm font-semibold bg-[#D17842] text-white hover:bg-[#B85F30] transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2"
            >
              <QrCode size={16} /> Scanner
            </Link>

            {/* Language Selector removed */}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {/* </header> */}
      {/* Overlay sombre pour mobile */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      {/* Menu mobile */}
      {mobileMenuOpen && (
        <div
          ref={menuRef}
          className="md:hidden fixed top-16 left-0 right-0 z-40 bg-white dark:bg-gray-900 shadow-2xl border-b border-gray-200 dark:border-gray-700"
        >
          <div className="px-4 pt-4 pb-6 space-y-3">
            {/* Navigation Links */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-center flex items-center justify-center gap-2 ${
                  isActive("/")
                    ? "bg-[#D17842] text-white shadow-md"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <Home size={16} /> Accueil
              </Link>
              <Link
                to="/collections"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-center flex items-center justify-center gap-2 ${
                  isActive("/collections")
                    ? "bg-[#D17842] text-white shadow-md"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <Palette size={16} /> Collections
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-center flex items-center justify-center gap-2 ${
                  isActive("/about")
                    ? "bg-[#D17842] text-white shadow-md"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <Info size={16} /> À propos
              </Link>
              <Link
                to="/scan"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 bg-[#D17842] text-white hover:bg-[#B85F30] shadow-md text-center flex items-center justify-center gap-2"
              >
                <QrCode size={16} /> Scanner
              </Link>
            </div>

            {/* Language Selector Mobile removed */}

            {/* Theme Toggle Mobile */}
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center gap-2"
              >
                {isDarkMode ? (
                  <>
                    <Sun size={16} /> Mode Clair
                  </>
                ) : (
                  <>
                    <Moon size={16} /> Mode Sombre
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
