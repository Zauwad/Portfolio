import { useRef, useState, useMemo, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "../../primitives/Container";
import { PrimaryCTA } from "../../primitives/PrimaryCTA";
import { Marquee } from "../../primitives/Marquee";
import { ParticleField } from "../../primitives/ParticleField";
import HeroTuner, { DEFAULT_DUAL_SETTINGS } from "./HeroTuner";
import { EASE } from "../../lib/ease";

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.1]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  // Track active document theme ("dark" | "light")
  const [currentTheme, setCurrentTheme] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("light") ? "light" : "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => {
      setCurrentTheme(root.classList.contains("light") ? "light" : "dark");
    };
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Live configurable tuner state with dual-theme localStorage persistence
  const [tunerSettings, setTunerSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("hero_tuner_dual_settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          dark: { ...DEFAULT_DUAL_SETTINGS.dark, ...(parsed.dark || {}) },
          light: { ...DEFAULT_DUAL_SETTINGS.light, ...(parsed.light || {}) },
        };
      }
    } catch {
      // fallback
    }
    return DEFAULT_DUAL_SETTINGS;
  });

  // Current active theme settings
  const activeSettings = tunerSettings[currentTheme] || tunerSettings.dark || DEFAULT_DUAL_SETTINGS.dark;

  // Dynamically compute the 4-corner & 4-edge mask in real time
  const dynamicMask = useMemo(() => {
    const {
      cutTL = 0,
      cutTR = 0,
      cutBL = 0,
      cutBR = 0,
      fadeLeft = 0,
      fadeRight = 0,
      fadeTop = 0,
      fadeBottom = 14,
      hideLeft = 0,
      hideRight = 0,
      hideTop = 0,
      hideBottom = 0,
      vignette = 88,
    } = activeSettings;
    const vigRad = vignette;
    const vigMid = Math.max(10, vigRad * 0.7);

    const layers = [
      `radial-gradient(ellipse ${vigRad}% ${vigRad + 8}% at 56% 44%, black 18%, rgba(0,0,0,0.85) ${vigMid}%, transparent ${vigRad + 22}%)`,
    ];

    const addEdgeMask = (direction, hide, fade, softCurve = false) => {
      if (hide <= 0 && fade <= 0) return;
      const end = Math.min(100, hide + fade);
      if (fade <= 0) {
        layers.push(`linear-gradient(${direction}, transparent 0%, transparent ${hide}%, black ${hide}%, black 100%)`);
      } else if (softCurve) {
        const mid = Math.min(100, hide + fade * 0.6);
        layers.push(`linear-gradient(${direction}, transparent 0%, transparent ${hide}%, rgba(0,0,0,0.2) ${mid}%, black ${end}%, black 100%)`);
      } else {
        layers.push(`linear-gradient(${direction}, transparent 0%, transparent ${hide}%, black ${end}%, black 100%)`);
      }
    };

    addEdgeMask("to right", hideLeft, fadeLeft, true);
    addEdgeMask("to left", hideRight, fadeRight, false);
    addEdgeMask("to bottom", hideTop, fadeTop, false);
    addEdgeMask("to top", hideBottom, fadeBottom, false);

    if (cutTL > 0) layers.push(`radial-gradient(circle at 0% 0%, transparent 0%, transparent ${cutTL}%, black ${cutTL + 35}%)`);
    if (cutTR > 0) layers.push(`radial-gradient(circle at 100% 0%, transparent 0%, transparent ${cutTR}%, black ${cutTR + 35}%)`);
    if (cutBL > 0) layers.push(`radial-gradient(circle at 0% 100%, transparent 0%, transparent ${cutBL}%, black ${cutBL + 35}%)`);
    if (cutBR > 0) layers.push(`radial-gradient(circle at 100% 100%, transparent 0%, transparent ${cutBR}%, black ${cutBR + 35}%)`);

    return layers.join(", ");
  }, [activeSettings]);

  const handleThemeChange = (newTheme) => {
    const root = document.documentElement;
    const isDark = newTheme === "dark";
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light", !isDark);
    localStorage.setItem("theme", newTheme);
    setCurrentTheme(newTheme);
  };

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden border-b border-border">
      {/* Interactive 3D space dust particles */}
      <ParticleField />

      {/* Background grid */}
      <div className="grid-bg absolute inset-0" aria-hidden />

      {/* ========================================================================= */}
      {/* DESKTOP PATTERN: Cinematic Layered Portrait (≥ lg)                       */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          y: portraitY,
          left: `${activeSettings.posX}%`,
          width: "56%",
        }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
        className="hidden lg:flex absolute top-0 bottom-0 pointer-events-none overflow-hidden items-center justify-center z-0 select-none"
        aria-hidden
      >
        <div
          className="hero-portrait-desktop relative w-full h-full flex items-center justify-center"
          style={{
            maskImage: dynamicMask,
            WebkitMaskImage: dynamicMask,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
            opacity: activeSettings.opacity / 100,
          }}
        >
          <img
            src="/assets/MyPhoto.jpg"
            alt=""
            className="w-auto max-w-none object-cover object-top select-none pointer-events-none"
            style={{
              height: `${activeSettings.scale}%`,
              transform: `translateY(${activeSettings.posY}px)`,
              filter: `${activeSettings.isGrayscale ? "grayscale(100%)" : "grayscale(0%)"} contrast(${activeSettings.contrast}%) brightness(${activeSettings.brightness}%)`,
            }}
            draggable="false"
          />
        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET PATTERN: Silhouette with Soft Feathering (< lg)          */}
      {/* ========================================================================= */}
      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        className="block lg:hidden absolute top-2 sm:top-4 right-0 w-[270px] xs:w-[310px] sm:w-[360px] md:w-[420px] h-[390px] xs:h-[420px] sm:h-[460px] md:h-[520px] pointer-events-none opacity-85 dark:opacity-95 overflow-hidden z-0 select-none"
        aria-hidden
      >
        <div className="hero-portrait-mobile w-full h-full">
          <img
            src="/assets/MyPhoto.jpg"
            alt=""
            className="w-full h-full object-cover object-[50%_12%]"
            draggable="false"
          />
        </div>
      </motion.div>

      {/* Editorial Content */}
      <Container size="wide" className="relative z-10 pt-36 xs:pt-44 sm:pt-48 md:pt-52 lg:py-32 pb-12 sm:pb-16 md:pb-20">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-2xl lg:max-w-3xl"
        >
          <div className="mb-4 sm:mb-5">
            <span className="mono-label inline-block tracking-[0.2em] text-fg-muted border-b border-fg/25 pb-1 text-[11px] sm:text-xs">
              SOFTWARE ENGINEER
            </span>
          </div>

          <h1 className="hero-display text-balance drop-shadow-sm">
            <span className="block overflow-hidden py-0.5 sm:py-1">
              <motion.span
                className="block"
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                Backend that scales.
              </motion.span>
            </span>
            <span className="block overflow-hidden py-0.5 sm:py-1">
              <motion.span
                className="block text-fg-muted font-serif italic"
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              >
                Frontend that feels.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
            className="text-[14px] sm:text-base md:text-lg mt-5 sm:mt-6 md:mt-8 max-w-[34ch] sm:max-w-[48ch] text-fg-muted leading-relaxed"
          >
            Currently at A Maze Venture. Building web products and business platforms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            className="mt-6 sm:mt-8 md:mt-12 flex flex-col items-start gap-4 sm:gap-5"
          >
            <div className="flex w-full sm:w-auto items-center gap-2.5 sm:gap-3.5">
              <PrimaryCTA
                variant="solid"
                size="lg"
                to="/projects"
                className="flex-1 sm:flex-initial text-center justify-center py-3"
              >
                View Work
              </PrimaryCTA>
              <PrimaryCTA
                variant="outline"
                size="lg"
                to="/contacts"
                className="flex-1 sm:flex-initial text-center justify-center py-3"
              >
                Get in touch
              </PrimaryCTA>
            </div>
            <div>
              <a
                href="/Ridwanul_Azim_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mono-label inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg text-xs py-1 px-0.5"
              >
                Resume <span aria-hidden>↓</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Marquee at section bottom */}
      <Marquee
        items={[
          "API Architecture",
          "Distributed Caching",
          "Multi-Tenant Systems",
          "Containerized Deploys",
          "State Orchestration",
          "Zero-Downtime CI/CD",
          "Type-Safe Contracts",
          "Background Workers",
          "Database Indexing",
        ]}
        separator="◇"
        speed={55}
      />

      {/* Live Tuner Floating UI Control (Disabled for production - kept in codebase for future tuning) */}
      {false && (
        <HeroTuner
          settings={tunerSettings}
          onUpdate={setTunerSettings}
          onReset={() => {
            setTunerSettings(DEFAULT_DUAL_SETTINGS);
            try {
              localStorage.setItem("hero_tuner_dual_settings", JSON.stringify(DEFAULT_DUAL_SETTINGS));
            } catch {
              // ignore
            }
          }}
          activeTheme={currentTheme}
          onThemeChange={handleThemeChange}
        />
      )}
    </section>
  );
}
