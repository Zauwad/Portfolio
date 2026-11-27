import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { Container } from "../../primitives/Container";
import { PrimaryCTA } from "../../primitives/PrimaryCTA";
import { projects } from "../../data/portfolio";
import { TiltCard } from "../../primitives/TiltCard";
import { getTechIcon } from "../../lib/techIcons";
import { EASE } from "../../lib/ease";
import { Helmet } from "react-helmet";

function ScrollProjectArticle({ project, index }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      layout="position"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{
        layout: { type: "spring", stiffness: 300, damping: 28 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
      }}
      className="group relative flex flex-col justify-between overflow-hidden bg-elev1 p-5 md:p-8 transition-colors duration-500 hover:bg-elev2"
    >
      {/* Interactive spotlight cursor mask effect */}
      {mousePos.active && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, var(--accent-glow), transparent 75%)`,
          }}
        />
      )}

      <div>
        <div className="flex items-center justify-between mb-3.5">
          <span className="mono-data font-mono text-xs text-accent font-semibold tracking-wider">
            0{project.id}
          </span>
          <span className="mono-label font-mono text-xs text-fg-dim">
            {project.role}
          </span>
        </div>

        {/* Image with 3D Tilt */}
        <TiltCard maxTilt={5} glare={false}>
          <Link
            to={`/projects/${project.id}`}
            className="relative block aspect-[16/10] overflow-hidden rounded-sm border border-border bg-bg-base"
          >
            <img
              src={project.images[0]}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover object-top opacity-90 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
              style={{ outline: "1px solid rgba(255, 255, 255, 0.08)", outlineOffset: "-1px" }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)",
              }}
            />
          </Link>
        </TiltCard>

        <header className="mt-5 md:mt-6">
          <Link to={`/projects/${project.id}`} className="block">
            <h3
              className="h3-card font-serif text-fg transition-colors group-hover:text-accent tracking-tight"
              style={{ fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: 1.15 }}
            >
              {project.title}
            </h3>
            <p className="font-sans text-[13.5px] sm:text-sm text-accent/90 font-medium tracking-wide mt-1.5">
              {project.subtitle}
            </p>
          </Link>
        </header>

        <p className="body-m mt-3.5 text-fg-muted leading-[1.7] text-[14.5px] sm:text-[15px] text-pretty">
          {project.desc}
        </p>

        {project.difficulty && (
          <div className="border-l-2 border-accent/70 pl-4 py-2.5 my-4 bg-accent/[0.03] rounded-r-sm">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent block">
              Core Challenge
            </span>
            <p className="text-[13px] sm:text-[13.5px] text-fg-muted leading-relaxed mt-1 text-pretty">
              {project.difficulty}
            </p>
          </div>
        )}

        {/* Stack chips with official SVG icons */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => {
            const iconData = getTechIcon(s);
            return (
              <span
                key={s}
                className="mono-micro font-mono inline-flex items-center gap-1.5 rounded border border-border/70 bg-bg-base/60 px-2.5 py-1 text-xs text-fg-muted transition-colors hover:text-fg hover:border-border-hi"
              >
                {iconData?.svg && (
                  <span className="h-3.5 w-3.5 shrink-0 opacity-75 flex items-center justify-center [&>svg]:h-3.5 [&>svg]:w-3.5">
                    {iconData.svg}
                  </span>
                )}
                <span>{s}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
        <div className="flex items-center gap-2">
          {project.link && (
            <PrimaryCTA
              variant="outline"
              size="sm"
              as="a"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Visit live ↗
            </PrimaryCTA>
          )}
          {project.repo && (
            <PrimaryCTA
              variant="ghost"
              size="sm"
              arrow={false}
              as="a"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Source
            </PrimaryCTA>
          )}
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="mono-label font-mono text-[11px] text-fg-dim transition-colors hover:text-fg"
        >
          Read brief →
        </Link>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <div className="relative">
      <Helmet>
        <title>Work — Ridwanul.dev</title>
        <meta
          name="description"
          content="Selected full-stack and frontend projects by Ridwanul Azim Zawad"
        />
      </Helmet>

      <section className="relative border-b border-border py-20 md:py-28">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
        <Container size="wide" className="relative">
          {/* Masked Editorial Headline */}
          <div className="mb-12 md:mb-16 max-w-[800px]">
            <h1 className="hero-display text-balance">
              <span className="block overflow-hidden py-1">
                <motion.span
                  className="block"
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  Selected projects.
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1">
                <motion.span
                  className="block text-fg-muted font-serif italic"
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                >
                  Shipped end-to-end.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
              className="body-l mt-4 md:mt-6 max-w-[58ch] text-fg-muted leading-relaxed"
            >
              Explore selected software products. Each case study covers the real-world problem, architecture decisions, and live links.
            </motion.p>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-2 rounded-xl overflow-hidden shadow-xl">
            {projects.map((p, i) => (
              <ScrollProjectArticle
                key={p.id}
                project={p}
                index={i}
              />
            ))}

            {/* CTA tile — fills the empty slot beside an odd-numbered last card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex flex-col items-center justify-center gap-5 md:gap-6 bg-elev1 p-6 text-center md:p-12"
            >
              <span className="mono-label font-mono text-[11px] text-fg-dim">
                08 · NEXT CHAPTER
              </span>
              <h3
                className="h3-card font-serif text-fg"
                style={{ fontSize: "clamp(22px, 2.4vw, 32px)" }}
              >
                Have a project in mind?
              </h3>
              <p className="body-m max-w-[44ch] text-fg-muted leading-relaxed">
                Open to freelance, contract, and hybrid roles — let's build
                something resilient and considered together.
              </p>
              <PrimaryCTA variant="solid" size="md" to="/contacts">
                Start a project →
              </PrimaryCTA>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}
