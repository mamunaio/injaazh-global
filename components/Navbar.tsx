"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { Code, Search, TrendingUp, PenTool, ArrowRight, Menu, X, Paintbrush, LayoutDashboard, ChevronDown } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  // Mobile menu sub-navigation states
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [currentPane, setCurrentPane] = useState<"main" | "services" | "category">("main");
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsHovered(false);
        setMobileMenuOpen(false);
        return;
      }

      if (mobileMenuOpen && e.key === "Tab") {
        const drawerFocusable = Array.from(
          drawerRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          ) || []
        ).filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");

        const focusable = hamburgerRef.current ? [hamburgerRef.current, ...drawerFocusable] : drawerFocusable;
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !focusable.includes(document.activeElement as HTMLElement)) {
            e.preventDefault();
            last.focus();
          } else if (drawerFocusable.length > 0 && document.activeElement === drawerFocusable[0] && hamburgerRef.current) {
            e.preventDefault();
            hamburgerRef.current.focus();
          }
        } else {
          if (document.activeElement === last || !focusable.includes(document.activeElement as HTMLElement)) {
            e.preventDefault();
            first.focus();
          } else if (drawerFocusable.length > 0 && document.activeElement === hamburgerRef.current) {
            e.preventDefault();
            drawerFocusable[0].focus();
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Manage mobile drawer focus trap initial focus & focus restoration
  useEffect(() => {
    if (mobileMenuOpen) {
      const activeTrigger = (document.activeElement && document.activeElement !== document.body)
        ? (document.activeElement as HTMLElement)
        : hamburgerRef.current;
      previousFocusRef.current = activeTrigger;
      const timer = setTimeout(() => {
        const focusable = Array.from(
          drawerRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          ) || []
        ).filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");
        if (focusable.length > 0) {
          focusable[0].focus();
        } else if (activeTrigger && typeof activeTrigger.focus === "function") {
          activeTrigger.focus();
        }
      }, 50);

      return () => {
        clearTimeout(timer);
        if (activeTrigger && typeof activeTrigger.focus === "function") {
          activeTrigger.focus();
        }
      };
    }
  }, [mobileMenuOpen]);

  // Reset mobile sub-menu states when drawer is closed
  useEffect(() => {
    if (!mobileMenuOpen) {
      const timer = setTimeout(() => {
        setCurrentPane("main");
        setActiveCategory(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [mobileMenuOpen]);

  const paneVariants = {
    enter: (dir: "forward" | "backward") => ({
      x: dir === "forward" ? "100%" : "-100%",
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: "forward" | "backward") => ({
      x: dir === "forward" ? "-100%" : "100%",
      opacity: 0
    })
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services", isDropdown: true },
    { name: "Agency", href: "/agency" },
    { name: "Insights", href: "/insights" },
    { name: "Team", href: "/team" }
  ];

  const services = [
    {
      title: "Web Dev",
      icon: Code,
      items: [
        { name: "Next.js Architectures", link: "/services/web-dev/nextjs-architectures" },
        { name: "Headless Commerce", link: "/services/web-dev/headless-commerce" },
        { name: "Custom Web Apps", link: "/services/web-dev/custom-web-apps" }
      ],
      caseStudy: {
        title: "ThemesJet — Premium Marketplace",
        image: "/assets/themes_jet_final.webp",
        tags: "WEB DEV · MARKETPLACE · 🌐 GLOBAL",
        stats: "500+ Assets · 10k+ Developers",
        link: "/work/themesjet"
      }
    },
    {
      title: "UI/UX Design",
      icon: Paintbrush,
      items: [
        { name: "Brand Identity", link: "/services/ui-ux-design/brand-identity" },
        { name: "Design Systems", link: "/services/ui-ux-design/design-systems" },
        { name: "Motion Graphics", link: "/services/ui-ux-design/motion-graphics" }
      ],
      caseStudy: {
        title: "InCode — Developer Platform UI/UX",
        image: "/assets/incode.png",
        tags: "UI/UX · DEVELOPER SAAS · DESIGN SYSTEM",
        stats: "Dark-Mode Design System · High-Contrast DX",
        link: "/work/incode"
      }
    },
    {
      title: "SEO",
      icon: Search,
      items: [
        { name: "Technical Audits", link: "/services/seo/technical-audits" },
        { name: "Local Rankings", link: "/services/seo/local-rankings" },
        { name: "Keyword Strategy", link: "/services/seo/keyword-strategy" }
      ],
      caseStudy: {
        title: "AKA Moving — Local SEO & Conversion",
        image: "/assets/aka_moving_final.webp",
        tags: "SEO · LOCAL B2C · CANADA",
        stats: "Hyper-Local SEO Silos · Quote Estimation Funnel",
        link: "/work/aka-moving"
      }
    },
    {
      title: "Marketing",
      icon: TrendingUp,
      items: [
        { name: "PPC Campaigns", link: "/services/marketing/ppc-campaigns" },
        { name: "Growth Automation", link: "/services/marketing/growth-automation" },
        { name: "Conversion Optimization", link: "/services/marketing/conversion-optimization" }
      ],
      caseStudy: {
        title: "Deliver My Motor — UK Lead-Gen Marketplace",
        image: "/assets/deliver-my-motor.png",
        tags: "MARKETING · LEAD GEN · UK LOGISTICS",
        stats: "Instant Quote Engine · High-Intent Acquisition",
        link: "/work/deliver-my-motor"
      }
    },
    {
      title: "Content",
      icon: PenTool,
      items: [
        { name: "Editorial Writing", link: "/services/content/editorial-writing" },
        { name: "Brand Narrative", link: "/services/content/brand-narrative" },
        { name: "Copywriting", link: "/services/content/copywriting" }
      ],
      caseStudy: {
        title: "The Ultrasound Source — Clinical Editorial Hub",
        image: "/assets/news-tuss.png",
        tags: "CONTENT · YMYL EDITORIAL · MEDTECH",
        stats: "Clinical Knowledge Hub · High-Authority Articles",
        link: "/work/the-ultrasound-source"
      }
    },
    {
      title: "Strategy",
      icon: LayoutDashboard,
      items: [
        { name: "Digital Transformation", link: "/services/strategy/digital-transformation" },
        { name: "Business Intelligence", link: "/services/strategy/business-intelligence" },
        { name: "UX Audits", link: "/services/strategy/ux-audits" }
      ],
      caseStudy: {
        title: "Odyssey — Multi-Tenant SaaS & Live BI Analytics",
        image: "/assets/odyssey.png",
        tags: "STRATEGY · BUSINESS INTELLIGENCE · SAAS",
        stats: "Real-Time Telemetry · Multi-Tenant Architecture",
        link: "/work/odyssey"
      }
    },
  ];

  const routeService = services.find((service) => {
    const categoryPath = "/services/" + service.title.toLowerCase().replace(/[\s\/]+/g, "-");
    return pathname === categoryPath || pathname.startsWith(categoryPath + "/");
  })?.title;
  const [activeMegaMenuService, setActiveMegaMenuService] = useState(routeService ?? "Web Dev");

  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    if (routeService) setActiveMegaMenuService(routeService);
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 w-full z-[100] transition-[background-color,border-color,padding] duration-300 ${
          isScrolled ? "pt-0 pb-0" : "pt-4 pb-0"
        } ${
          isScrolled || isHovered
            ? "bg-[#F5F5F0]/95 dark:bg-[#060608]/95 backdrop-blur-xl border-b border-primary/10"
            : "bg-transparent backdrop-blur-none border-b border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <Link href="/" className="relative z-[101] flex items-center h-12 w-auto">
            <div className="relative h-full aspect-[3/1]">
              <Image
                src="/assets/logo.webp"
                alt="INJAAZH"
                fill
                className="object-contain dark:brightness-0 dark:invert transition-all duration-300"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 h-full relative">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              const isHoveredOrDropdownOpen = hoveredLink === link.name || (link.isDropdown && isHovered);
              return (
                <div
                  key={link.name}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    setHoveredLink(link.name);
                    if (link.isDropdown) {
                      handleMouseEnter();
                    } else if (isHovered) {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                      setIsHovered(false);
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredLink(null);
                    if (link.isDropdown) handleMouseLeave();
                  }}
                >
                  <div className="relative py-2 px-4 rounded-full flex items-center h-fit cursor-pointer group">
                    <Link
                      href={link.href}
                      className={`relative z-10 text-sm font-sans tracking-wide transition-colors duration-300 flex items-center gap-1 ${isActive
                        ? "text-[#6324FC] font-medium"
                        : "text-primary/70 hover:text-[#6324FC]"
                        }`}
                    >
                      {link.name}
                      {link.isDropdown && (
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isHovered ? "rotate-180 text-[#6324FC]" : "text-primary/50"}`} />
                      )}
                    </Link>

                    {/* Hover Pill Background */}
                    {isHoveredOrDropdownOpen && (
                      <motion.span
                        layoutId="navbar-hover-pill"
                        className="absolute inset-0 bg-primary/[0.05] dark:bg-white/[0.05] rounded-full -z-0"
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      />
                    )}

                    {/* Active Indicator Under Link */}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)]"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)]"
            >
              {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
              <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
              </div>

              <div className="relative w-full h-full px-6 py-3 rounded-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                {/* Flowing background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                {/* Bouncing/pulsating dot */}
                <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                <span className="relative z-10 flex items-center gap-2 font-heading tracking-wider text-neutral-900 dark:text-white capitalize transition-colors duration-500 font-semibold">
                  {"LET'S TALK"}
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-[#6324FC] dark:group-hover:text-white" />
                </span>
              </div>
            </Link>
          </div>

          {/* Mobile Action Buttons (Let's Talk & Hamburger Toggle) */}
          <div className="lg:hidden flex items-center gap-3 relative z-[101]">
            {!mobileMenuOpen && (
              <Link
                href="/contact"
                className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95 hover:shadow-[0_0_20px_rgba(99,36,252,0.3)]"
              >
                {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
                <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                  <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                </div>

                <div className="relative w-full h-full px-3.5 py-1.5 rounded-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-2 z-10">
                  {/* Pulsating dot */}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                  <span className="relative z-10 flex items-center gap-1 font-heading text-[14px] tracking-wider text-neutral-900 dark:text-white capitalize transition-colors duration-500 font-semibold">
                    {"LET'S TALK"}
                    <ArrowRight className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-[#6324FC] dark:group-hover:text-white" />
                  </span>
                </div>
              </Link>
            )}

            <button
              ref={hamburgerRef}
              type="button"
              className="text-primary hover:text-[#6324FC] transition-colors p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileMenuOpen ? <X className="w-8 h-8" aria-hidden="true" /> : <Menu className="w-8 h-8" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto", pointerEvents: "auto" }}
              exit={{ opacity: 0, height: 0, pointerEvents: "none" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="absolute top-[100%] -mt-px left-0 w-full bg-[#F5F5F0]/[0.98] dark:bg-[#08080C]/[0.98] backdrop-blur-3xl border-b border-primary/10 shadow-2xl overflow-hidden"
            >
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
                <div className="grid grid-cols-12 gap-8">

                  {/* 6 Services across a 3x2 Grid */}
                  <div className="col-span-8 grid grid-cols-3 gap-y-12 gap-x-8">
                    {services.map((svc, i) => {
                      const categorySlug = `/services/${svc.title.toLowerCase().replace(/[\s\/]+/g, '-')}`;
                      const isCategoryActive = pathname === categorySlug || pathname.startsWith(categorySlug + "/");
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.05 + 0.1 }}
                          className="flex flex-col gap-4"
                          onMouseEnter={() => setActiveMegaMenuService(svc.title)}
                        >
                          <div className={`flex items-center gap-3 mb-2 group/title cursor-pointer transition-all duration-300 ${isCategoryActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}>
                            <svc.icon className={`w-5 h-5 transition-colors ${isCategoryActive ? 'text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]' : 'text-[#6324FC]'}`} />
                            <Link href={categorySlug} onClick={() => setIsHovered(false)} className="flex items-center gap-2">
                              <h3 className={`font-heading text-2xl tracking-wide transition-colors ${isCategoryActive ? 'text-[#00E5FF] font-semibold' : 'text-primary group-hover/title:text-[#6324FC]'}`}>
                                {svc.title}
                              </h3>
                              {isCategoryActive && (
                                <motion.span layoutId="mega-active" className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.8)] animate-pulse" />
                              )}
                            </Link>
                          </div>
                          <ul className="flex flex-col gap-1.5">
                            {svc.items.map((item, idx) => {
                              const isItemActive = pathname === item.link;
                              return (
                                <li key={idx} className="group/link flex items-center">
                                  <Link
                                    href={item.link}
                                    onClick={() => setIsHovered(false)}
                                    className={`w-full normal-case font-sans text-sm tracking-wide transition-all duration-300 flex items-center justify-between py-1.5 px-3 -mx-3 rounded-xl ${isItemActive
                                      ? "text-[#6324FC] dark:text-[#00E5FF] font-medium bg-[#6324FC]/10 dark:bg-[#00E5FF]/10 border border-[#6324FC]/20 dark:border-[#00E5FF]/20 shadow-[0_0_15px_rgba(99,36,252,0.12)] dark:shadow-[0_0_15px_rgba(0,229,255,0.12)]"
                                      : "text-primary/60 hover:text-primary hover:bg-white/[0.04] font-light"
                                      }`}
                                  >
                                    <span className="flex items-center gap-2">
                                      <ArrowRight className={`w-3.5 h-3.5 transition-all duration-300 ${isItemActive
                                        ? "opacity-100 translate-x-0 text-[#6324FC] dark:text-[#00E5FF]"
                                        : "opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[#6324FC]"
                                        }`} />
                                      <span className={isItemActive ? "text-neutral-900 dark:text-white font-medium" : ""}>{item.name}</span>
                                    </span>
                                    {isItemActive && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] dark:bg-[#00E5FF] shadow-[0_0_8px_#6324FC] dark:shadow-[0_0_8px_#00E5FF] animate-pulse shrink-0" />
                                    )}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Featured Case Study Right Column */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="col-span-4 border-l border-primary/10 pl-8 relative"
                  >
                    <div className="text-xs font-heading  text-[#6324FC] capitalize tracking-widest mb-4">Featured Case Study</div>

                    <AnimatePresence mode="wait">
                      {services.map((svc) => (
                        svc.title === activeMegaMenuService && (
                          <motion.div
                            key={svc.title}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Link href={svc.caseStudy.link} onClick={() => setIsHovered(false)} className="group relative block overflow-hidden cursor-pointer">
                              <div className="relative w-full aspect-video rounded-xl bg-primary/5 border border-primary/10 group-hover:border-[#6324FC]/40 mb-4 overflow-hidden transition-colors duration-300 shadow-sm">
                                <Image
                                  src={svc.caseStudy.image}
                                  alt={svc.caseStudy.title}
                                  fill
                                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 100vw"
                                  className="object-cover object-top scale-100 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                                />
                              </div>
                              <div className="font-heading text-[12px] tracking-widest text-[#6324FC] mb-2">{svc.caseStudy.tags}</div>
                              <h4 className="font-heading text-2xl tracking-wide text-primary group-hover:text-[#6324FC] transition-colors mb-2">{svc.caseStudy.title}</h4>
                              <div className="font-sans text-sm font-light text-primary/50 mb-3">{svc.caseStudy.stats}</div>
                              <p className="font-sans text-sm font-light text-primary/60 flex items-center gap-2 group-hover:text-primary transition-colors">
                                View Full Study <ArrowRight className="w-4 h-4 text-[#6324FC]" />
                              </p>
                            </Link>
                          </motion.div>
                        )
                      ))}
                    </AnimatePresence>
                  </motion.div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Off-canvas Drawer Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setMobileMenuOpen(false);
              setCurrentPane("main");
            }}
            aria-hidden="true"
            tabIndex={-1}
            className="fixed inset-0 z-[98] bg-black"
          />
        )}
      </AnimatePresence>

      {/* Slide-in Mobile Drawer */}
      <motion.div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
        initial={false}
        animate={{ x: mobileMenuOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed top-0 right-0 z-[99] w-full max-w-[400px] h-screen bg-background border-l border-primary/10 shadow-2xl p-6 pt-32 pb-12 flex flex-col overflow-hidden"
      >
            {/* Horizontal sliding panes area */}
            <div className="relative flex-grow overflow-hidden w-full h-full flex flex-col">
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>

                {/* PANE 1: MAIN MENU */}
                {currentPane === "main" && (
                  <motion.div
                    key="main"
                    custom={direction}
                    variants={paneVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "tween", duration: 0.25, ease: "easeInOut" }}
                    className="flex flex-col gap-4 w-full h-full overflow-y-auto pr-2 absolute inset-0 custom-scrollbar"
                  >
                    {/* Main Nav Items */}
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                      return (
                        <div key={link.name} className="w-full">
                          {link.isDropdown ? (
                            <button
                              onClick={() => {
                                setDirection("forward");
                                setCurrentPane("services");
                              }}
                              className="w-full font-sans text-base font-medium tracking-wide text-primary hover:text-[#6324FC] transition-colors flex items-center justify-between group text-left cursor-pointer py-2"
                            >
                              <span>{link.name}</span>
                              <ChevronDown className="w-4 h-4 -rotate-90 text-[#6324FC]" />
                            </button>
                          ) : (
                            <Link
                              href={link.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`font-sans text-base font-medium tracking-wide transition-colors flex items-center justify-between group py-2 ${isActive ? "text-[#6324FC]" : "text-primary hover:text-[#6324FC]"
                                }`}
                            >
                              <span>{link.name}</span>
                              {isActive ? (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)]" />
                              ) : (
                                <ArrowRight className="w-4 h-4 text-[#6324FC] opacity-0 group-hover:opacity-100 transition-opacity" />
                              )}
                            </Link>
                          )}
                          <div className="w-full h-[1px] bg-primary/5 mt-2" />
                        </div>
                      );
                    })}

                    {/* Contact Link in menu */}
                    <div className="w-full">
                      <Link
                        href="/contact"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-sans text-base font-medium tracking-wide transition-colors flex items-center justify-between group py-2 ${pathname === "/contact" ? "text-[#6324FC]" : "text-primary hover:text-[#6324FC]"
                          }`}
                      >
                        <span>Contact</span>
                        {pathname === "/contact" ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)]" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-[#6324FC] opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </Link>
                      <div className="w-full h-[1px] bg-primary/5 mt-2" />
                    </div>

                    {/* Get in touch footer */}
                    <div className="mt-auto pt-8">
                      <div className="font-heading  text-[14px] text-primary/40 tracking-widest capitalize mb-4">Get in touch</div>
                      <a href="mailto:contact@injaazh.com" className="font-sans font-light text-xl text-[#6324FC]">contact@injaazh.com</a>
                    </div>
                  </motion.div>
                )}

                {/* PANE 2: SERVICES CATEGORIES */}
                {currentPane === "services" && (
                  <motion.div
                    key="services"
                    custom={direction}
                    variants={paneVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "tween", duration: 0.25, ease: "easeInOut" }}
                    className="flex flex-col gap-4 w-full h-full overflow-y-auto pr-2 absolute inset-0 custom-scrollbar"
                  >
                    {/* Back header */}
                    <button
                      onClick={() => {
                        setDirection("backward");
                        setCurrentPane("main");
                        setActiveCategory(null);
                      }}
                      className="flex items-center gap-2 font-heading  text-[12px] tracking-widest text-primary/50 hover:text-primary transition-colors text-left capitalize mb-4 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 rotate-180 text-[#6324FC]" />
                      Back to Menu
                    </button>

                    <h3 className="font-heading font-semibold text-primary tracking-wide mb-2 border-b border-primary/10 pb-4">Our Services</h3>

                    {services.map((svc, i) => {
                      const categorySlug = `/services/${svc.title.toLowerCase().replace(/[\s\/]+/g, '-')}`;
                      const isCategoryActive = pathname === categorySlug || pathname.startsWith(categorySlug + "/");
                      const isOpen = activeCategory === i || (activeCategory === null && isCategoryActive);
                      return (
                        <div key={i} className="w-full">
                          <button
                            onClick={() => {
                              setActiveCategory(isOpen ? -1 : i);
                            }}
                            aria-expanded={isOpen}
                            aria-controls={`mobile-nav-service-${i}`}
                            className={`w-full font-sans text-base font-medium tracking-wide transition-colors flex items-center justify-between group text-left cursor-pointer py-2 ${isCategoryActive ? "text-[#00E5FF]" : "text-primary hover:text-[#6324FC]"
                              }`}
                          >
                            <span className="flex items-center gap-3">
                              <svc.icon className={`w-4 h-4 ${isCategoryActive ? "text-[#00E5FF]" : "text-[#6324FC]"}`} />
                              {svc.title}
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isCategoryActive ? "text-[#00E5FF]" : "text-[#6324FC]"} ${isOpen ? "rotate-180" : ""}`} />
                          </button>

                          <motion.div
                            id={`mobile-nav-service-${i}`}
                            role="region"
                            aria-label={`${svc.title} subservices`}
                            initial={false}
                            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden mt-2 pl-7 border-l border-primary/10 flex flex-col gap-1.5"
                          >
                            {svc.items.map((item, idx) => {
                              const isSubActive = pathname === item.link;
                              return (
                                <Link
                                  key={idx}
                                  href={item.link}
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    setActiveCategory(null);
                                  }}
                                  className={`font-sans text-sm tracking-wide transition-colors flex items-center justify-between group py-1.5 px-2.5 rounded-lg ${isSubActive
                                    ? "text-[#6324FC] dark:text-[#00E5FF] bg-[#6324FC]/10 dark:bg-[#00E5FF]/10 border border-[#6324FC]/20 dark:border-[#00E5FF]/20 font-medium"
                                    : "text-primary/70 hover:text-[#6324FC]"
                                    }`}
                                >
                                  <span className="flex items-center gap-2">
                                    {isSubActive && <span className="w-1.5 h-1.5 rounded-full bg-[#6324FC] dark:bg-[#00E5FF] shadow-[0_0_8px_#6324FC] dark:shadow-[0_0_8px_#00E5FF] animate-pulse" />}
                                    <span className={isSubActive ? "text-neutral-900 dark:text-white font-medium" : ""}>{item.name}</span>
                                  </span>
                                  <ArrowRight className={`w-3.5 h-3.5 ${isSubActive ? "text-[#6324FC] dark:text-[#00E5FF] opacity-100" : "text-[#6324FC] opacity-0 group-hover:opacity-100"}`} />
                                </Link>
                              );
                            })}
                          </motion.div>
                          <div className="w-full h-[1px] bg-primary/5 mt-2" />
                        </div>
                      );
                    })}
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>
    </>
  );
}
