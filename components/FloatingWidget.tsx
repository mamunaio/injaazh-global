"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Sun, Moon, Monitor } from "lucide-react";

const THEME_OPTIONS = [
  { id: "light", icon: Sun, label: "LIGHT" },
  { id: "dark", icon: Moon, label: "DARK" },
  { id: "system", icon: Monitor, label: "SYSTEM" },
] as const;

export default function FloatingWidget() {
  const [theme, setTheme] = useState<string>("dark");
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const menuItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    // Scroll listener for back to top button
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const applyTheme = useCallback((newTheme: string) => {
    const root = document.documentElement;
    if (newTheme === "system") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", isDark);
    } else {
      root.classList.toggle("dark", newTheme === "dark");
    }
  }, []);

  // Theme initialization on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark" || storedTheme === "system") {
      setTheme(storedTheme);
      applyTheme(storedTheme);
    } else {
      setTheme("system");
      applyTheme("system");
    }
  }, [applyTheme]);

  // Reactive OS preference listening when theme is "system"
  useEffect(() => {
    if (theme !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      const root = document.documentElement;
      root.classList.toggle("dark", e.matches);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, [theme]);

  // Outside click and Escape key dismissal for theme menu
  useEffect(() => {
    if (!showThemeMenu) return;

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowThemeMenu(false);
      }
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowThemeMenu(false);
        triggerButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    document.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [showThemeMenu]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
    setShowThemeMenu(false);
    triggerButtonRef.current?.focus();
  };

  const focusMenuItem = (index: number) => {
    const target = menuItemRefs.current[index];
    if (target) {
      target.focus();
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setShowThemeMenu(true);
      setTimeout(() => {
        const activeIdx = THEME_OPTIONS.findIndex((item) => item.id === theme);
        focusMenuItem(activeIdx >= 0 ? activeIdx : 0);
      }, 50);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setShowThemeMenu(true);
      setTimeout(() => {
        focusMenuItem(THEME_OPTIONS.length - 1);
      }, 50);
    }
  };

  const handleMenuItemKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (index + 1) % THEME_OPTIONS.length;
      focusMenuItem(nextIndex);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (index - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
      focusMenuItem(prevIndex);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusMenuItem(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusMenuItem(THEME_OPTIONS.length - 1);
    } else if (e.key === "Tab") {
      setShowThemeMenu(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] flex flex-col items-end gap-3 md:gap-4">
      {/* Theme Toggle */}
      <div
        ref={containerRef}
        className="relative flex flex-col items-end"
        onMouseEnter={() => setShowThemeMenu(true)}
        onMouseLeave={() => setShowThemeMenu(false)}
      >
        <AnimatePresence>
          {showThemeMenu && (
            <motion.div
              role="menu"
              aria-label="Theme selection menu"
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-16 right-0 bg-white/90 dark:bg-black/80 backdrop-blur-2xl border border-black/10 dark:border-white/10 p-2 flex flex-col gap-1 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden min-w-[140px]"
            >
              {THEME_OPTIONS.map((item, index) => (
                <button
                  key={item.id}
                  ref={(el) => {
                    menuItemRefs.current[index] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === item.id}
                  tabIndex={showThemeMenu ? 0 : -1}
                  onClick={() => handleThemeChange(item.id)}
                  onKeyDown={(e) => handleMenuItemKeyDown(e, index)}
                  className={`flex items-center gap-3 px-4 py-2.5 font-heading text-[12px] tracking-[0.2em] transition-all rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] ${
                    theme === item.id
                      ? "bg-[#6324FC] text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-white"
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5" /> {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={triggerButtonRef}
          type="button"
          onClick={() => setShowThemeMenu((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
          aria-label="Select color theme"
          aria-haspopup="true"
          aria-expanded={showThemeMenu}
          className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2"
        >
          {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
          <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
            <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
          </div>

          <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center z-10">
            {/* Flowing background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

            {mounted ? (
              theme === "light" ? (
                <Sun className="w-5 h-5 text-[#6324FC] relative z-10" />
              ) : theme === "dark" ? (
                <Moon className="w-5 h-5 text-[#6324FC] relative z-10" />
              ) : (
                <Monitor className="w-5 h-5 text-[#6324FC] relative z-10" />
              )
            ) : (
              <div className="w-5 h-5 relative z-10" />
            )}
          </div>
        </button>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-12 h-12 md:w-14 md:h-14 bg-[#6324FC] flex items-center justify-center text-white shadow-[0_15px_35px_rgba(99,36,252,0.3)] hover:bg-[#5219d6] transition-all duration-500 rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-500" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
