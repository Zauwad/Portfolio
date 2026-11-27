import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "../../primitives/Container";
import { PrimaryCTA } from "../../primitives/PrimaryCTA";
import { Marquee } from "../../primitives/Marquee";
import { ParticleField } from "../../primitives/ParticleField";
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

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden border-b border-border">
      {/* Interactive 3D space dust particles */}
      <ParticleField />

      {/* Background grid */}
      <div className="grid-bg absolute inset-0" aria-hidden />

      {/* ========================================================================= */}
      {/* DESKTOP PATTERN: Square Linear Left Gradient & Full-Height Blend (≥ lg)   */}
      {/* ========================================================================= */}
      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
        className="hidden lg:flex absolute right-0 top-0 bottom-0 w-[50%] xl:w-[48%] pointer-events-none overflow-hidden items-center justify-end z-0 select-none"
        aria-hidden
      >
        <div className="hero-portrait-desktop relative w-full h-full flex items-center justify-end">
          <img
            src="/assets/MyPhoto-desktop.jpg"
            alt=""
            className="h-[110%] w-auto max-w-none object-cover select-none translate-x-12 xl:translate-x-16 translate-y-2"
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
            <span className="mono-label inline-block tracking-[0.2em] text-fg-muted border-b border-white/20 pb-1 text-[11px] sm:text-xs">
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
            Software Engineer at A Maze Venture. Building dependable web apps and business platforms.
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
          "auth",
          "payments",
          "realtime",
          "dashboards",
          "subscriptions",
          "scheduling",
          "CRUD",
          "cloud sync",
          "deploys",
        ]}
        separator="◇"
        speed={50}
      />
    </section>
  );
}
