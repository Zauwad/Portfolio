import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

export const DEFAULT_DUAL_SETTINGS = {
  dark: {
    posX: 44,
    posY: 60,
    scale: 110,
    opacity: 100,
    contrast: 118,
    brightness: 90,
    cutTL: 13,
    cutTR: 14,
    cutBL: 26,
    cutBR: 26,
    fadeLeft: 30,
    fadeRight: 50,
    fadeTop: 16,
    fadeBottom: 14,
    hideLeft: 0,
    hideRight: 0,
    hideTop: 0,
    hideBottom: 0,
    vignette: 88,
    isGrayscale: true,
  },
  light: {
    posX: 44,
    posY: 60,
    scale: 110,
    opacity: 95,
    contrast: 102,
    brightness: 98,
    cutTL: 3,
    cutTR: 8,
    cutBL: 25,
    cutBR: 25,
    fadeLeft: 26,
    fadeRight: 24,
    fadeTop: 13,
    fadeBottom: 14,
    hideLeft: 0,
    hideRight: 0,
    hideTop: 0,
    hideBottom: 0,
    vignette: 95,
    isGrayscale: false,
  },
};

export default function HeroTuner({ settings, onUpdate, onReset, activeTheme, onThemeChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(activeTheme || "dark");
  const [copied, setCopied] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const drawerRef = useRef(null);
  const dragStateRef = useRef(null);

  const clampOffsetX = (nextX) => {
    if (typeof window === "undefined") return 0;
    const drawerWidth = drawerRef.current?.offsetWidth || 384;
    const minX = Math.min(0, -(window.innerWidth - drawerWidth - 40));
    return Math.max(minX, Math.min(0, nextX));
  };

  useEffect(() => {
    const onResize = () => {
      setOffsetX((prev) => clampOffsetX(prev));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleDragStart = (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    e.preventDefault();
    dragStateRef.current = {
      startClientX: e.clientX,
      startOffsetX: offsetX,
    };
    setIsDragging(true);

    const onPointerMove = (ev) => {
      if (!dragStateRef.current) return;
      const deltaX = ev.clientX - dragStateRef.current.startClientX;
      setOffsetX(clampOffsetX(dragStateRef.current.startOffsetX + deltaX));
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      dragStateRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  // Sync tab with external theme changes
  useEffect(() => {
    if (activeTheme) {
      setActiveTab(activeTheme);
    }
  }, [activeTheme]);

  // Read current tab's settings
  const currentTabSettings = settings[activeTab] || DEFAULT_DUAL_SETTINGS[activeTab];

  const handleTabChange = (theme) => {
    setActiveTab(theme);
    onThemeChange?.(theme);
  };

  const handleChange = (key, value) => {
    const updatedThemeSettings = { ...currentTabSettings, [key]: value };
    const updated = {
      ...settings,
      [activeTab]: updatedThemeSettings,
    };
    onUpdate(updated);
    try {
      localStorage.setItem("hero_tuner_dual_settings", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleCopy = () => {
    const json = JSON.stringify(currentTabSettings, null, 2);
    navigator.clipboard.writeText(json).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      prompt("Copy settings JSON:", json);
    });
  };

  const handleResetCurrent = () => {
    const defaultForTab = DEFAULT_DUAL_SETTINGS[activeTab];
    const updated = {
      ...settings,
      [activeTab]: defaultForTab,
    };
    onUpdate(updated);
    try {
      localStorage.setItem("hero_tuner_dual_settings", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {/* Floating Toggle Pill */}
      <div className="fixed bottom-5 right-5 z-[90] flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer flex items-center gap-2 rounded-full border border-border-hi bg-[var(--bg-elev1)]/95 px-4 py-2 text-xs font-mono font-medium text-fg shadow-2xl backdrop-blur-md transition-all hover:border-accent hover:text-accent hover:scale-105 active:scale-95"
          title="Toggle Hero Portrait Controls"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span>⚙️ Tune Hero</span>
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent uppercase font-bold">
            {activeTab === "dark" ? "Dark" : "Light"}
          </span>
        </button>
      </div>

      {/* Floating Control Drawer/Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{ right: `${20 - offsetX}px` }}
            className="fixed bottom-16 z-[90] w-96 max-w-[calc(100vw-2.5rem)] max-h-[82vh] overflow-y-auto rounded-2xl border border-border-hi bg-[var(--bg-elev1)]/95 p-5 text-fg shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
          >
            {/* Header & Tabs */}
            <div className="space-y-3 border-b border-border pb-3 mb-4">
              <div
                onPointerDown={handleDragStart}
                onDoubleClick={() => setOffsetX(0)}
                data-tuner-drag-handle="true"
                title="Drag horizontally to reposition (double-click to reset)"
                className={`flex items-center justify-between select-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div>
                  <span className="mono-label text-[10px] uppercase text-accent tracking-wider font-semibold flex items-center gap-1.5">
                    <span aria-hidden className="text-fg-dim">⋮⋮</span>
                    <span>SEPARATE THEME CONTROLS</span>
                  </span>
                  <h3 className="font-serif text-base font-medium text-fg">Hero Portrait Studio</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetCurrent}
                    className="rounded px-2 py-1 text-[11px] font-mono text-fg-dim hover:text-fg hover:bg-white/5 transition-colors"
                    title={`Reset ${activeTab} theme to defaults`}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full p-1 text-fg-muted hover:text-fg hover:bg-white/10 transition-colors"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Theme Segmented Switcher Tabs */}
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-black/20 p-1 border border-border">
                <button
                  type="button"
                  onClick={() => handleTabChange("dark")}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-mono font-medium transition-all ${
                    activeTab === "dark"
                      ? "bg-accent text-white shadow-md font-semibold"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <span>🌙 Dark Theme</span>
                  {activeTab === "dark" && <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange("light")}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-mono font-medium transition-all ${
                    activeTab === "light"
                      ? "bg-amber-500 text-black shadow-md font-bold"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <span>☀️ White Theme</span>
                  {activeTab === "light" && <span className="h-1.5 w-1.5 rounded-full bg-black animate-pulse" />}
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-fg-dim">
                <span>Currently Tuning: <strong className="text-fg uppercase">{activeTab} Mode</strong></span>
                <span>Auto-switches site theme</span>
              </div>
            </div>

            <div className="space-y-5 text-xs font-mono">
              {/* SECTION 1: 4-CORNER CUTOUT MATRIX */}
              <div className="space-y-3 rounded-xl border border-border/70 bg-white/[0.02] p-3.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <span className="mono-label text-[10px] uppercase text-fg-muted tracking-wider font-semibold block">
                    1. 4-Corner Cutouts (% soft cut)
                  </span>
                  <span className="text-[10px] text-accent">
                    TL {currentTabSettings.cutTL}% · TR {currentTabSettings.cutTR}%
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* Top-Left */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Top-Left</span>
                      <span className="text-accent font-semibold">{currentTabSettings.cutTL}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="75"
                      value={currentTabSettings.cutTL}
                      onChange={(e) => handleChange("cutTL", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Top-Right */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Top-Right</span>
                      <span className="text-accent font-semibold">{currentTabSettings.cutTR}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="75"
                      value={currentTabSettings.cutTR}
                      onChange={(e) => handleChange("cutTR", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Bottom-Left */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Bottom-Left</span>
                      <span className="text-accent font-semibold">{currentTabSettings.cutBL}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="75"
                      value={currentTabSettings.cutBL}
                      onChange={(e) => handleChange("cutBL", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Bottom-Right */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Bottom-Right</span>
                      <span className="text-accent font-semibold">{currentTabSettings.cutBR}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="75"
                      value={currentTabSettings.cutBR}
                      onChange={(e) => handleChange("cutBR", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: 4-EDGE FADES & VIGNETTE */}
              <div className="space-y-3 rounded-xl border border-border/70 bg-white/[0.02] p-3.5">
                <span className="mono-label text-[10px] uppercase text-fg-muted tracking-wider font-semibold block border-b border-border/50 pb-1.5">
                  2. Edge Fades & Vignette Spread
                </span>

                <div className="grid grid-cols-2 gap-3">
                  {/* Left Fade */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Left Fade</span>
                      <span className="text-accent font-semibold">{currentTabSettings.fadeLeft}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="80"
                      value={currentTabSettings.fadeLeft}
                      onChange={(e) => handleChange("fadeLeft", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Right Fade */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Right Fade</span>
                      <span className="text-accent font-semibold">{currentTabSettings.fadeRight}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="70"
                      value={currentTabSettings.fadeRight}
                      onChange={(e) => handleChange("fadeRight", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Top Fade */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Top Fade</span>
                      <span className="text-accent font-semibold">{currentTabSettings.fadeTop}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="60"
                      value={currentTabSettings.fadeTop}
                      onChange={(e) => handleChange("fadeTop", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Bottom Fade */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Bottom Fade</span>
                      <span className="text-accent font-semibold">{currentTabSettings.fadeBottom ?? 14}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="60"
                      value={currentTabSettings.fadeBottom ?? 14}
                      onChange={(e) => handleChange("fadeBottom", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Vignette Radius */}
                  <div className="col-span-2 space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Vignette</span>
                      <span className="text-accent font-semibold">{currentTabSettings.vignette}%</span>
                    </div>
                    <input
                      type="range"
                      min="35"
                      max="95"
                      value={currentTabSettings.vignette}
                      onChange={(e) => handleChange("vignette", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: 4-EDGE HIDE / CROP */}
              <div className="space-y-3 rounded-xl border border-border/70 bg-white/[0.02] p-3.5">
                <span className="mono-label text-[10px] uppercase text-fg-muted tracking-wider font-semibold block border-b border-border/50 pb-1.5">
                  3. Edge Hide / Crop (% hidden)
                </span>

                <div className="grid grid-cols-2 gap-3">
                  {/* Hide Left */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Hide Left</span>
                      <span className="text-accent font-semibold">{currentTabSettings.hideLeft ?? 0}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={currentTabSettings.hideLeft ?? 0}
                      onChange={(e) => handleChange("hideLeft", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Hide Right */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Hide Right</span>
                      <span className="text-accent font-semibold">{currentTabSettings.hideRight ?? 0}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={currentTabSettings.hideRight ?? 0}
                      onChange={(e) => handleChange("hideRight", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Hide Top */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Hide Top</span>
                      <span className="text-accent font-semibold">{currentTabSettings.hideTop ?? 0}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={currentTabSettings.hideTop ?? 0}
                      onChange={(e) => handleChange("hideTop", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Hide Bottom */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Hide Bottom</span>
                      <span className="text-accent font-semibold">{currentTabSettings.hideBottom ?? 0}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={currentTabSettings.hideBottom ?? 0}
                      onChange={(e) => handleChange("hideBottom", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 4: POSITION, SCALE & OPACITY */}
              <div className="space-y-3 rounded-xl border border-border/70 bg-white/[0.02] p-3.5">
                <span className="mono-label text-[10px] uppercase text-fg-muted tracking-wider font-semibold block border-b border-border/50 pb-1.5">
                  4. Position, Scale & Opacity ({activeTab.toUpperCase()})
                </span>

                <div className="space-y-2.5">
                  {/* Position X (Left %) */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Horizontal Position (Left)</span>
                      <span className="text-accent font-semibold">{currentTabSettings.posX}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="70"
                      value={currentTabSettings.posX}
                      onChange={(e) => handleChange("posX", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  {/* Vertical Y */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-fg-muted">Vertical Shift (Y)</span>
                      <span className="text-accent font-semibold">{currentTabSettings.posY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-70"
                      max="80"
                      value={currentTabSettings.posY}
                      onChange={(e) => handleChange("posY", Number(e.target.value))}
                      className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {/* Scale */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-fg-muted">Scale / Height</span>
                        <span className="text-accent font-semibold">{currentTabSettings.scale}%</span>
                      </div>
                      <input
                        type="range"
                        min="95"
                        max="140"
                        value={currentTabSettings.scale}
                        onChange={(e) => handleChange("scale", Number(e.target.value))}
                        className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>

                    {/* Master Opacity */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-fg-muted">Opacity</span>
                        <span className="text-accent font-semibold">{currentTabSettings.opacity}%</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="100"
                        value={currentTabSettings.opacity}
                        onChange={(e) => handleChange("opacity", Number(e.target.value))}
                        className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>

                  {/* Color Filter Controls */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-fg-muted">Contrast</span>
                        <span className="text-accent font-semibold">{currentTabSettings.contrast}%</span>
                      </div>
                      <input
                        type="range"
                        min="85"
                        max="140"
                        value={currentTabSettings.contrast}
                        onChange={(e) => handleChange("contrast", Number(e.target.value))}
                        className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-fg-muted">Brightness</span>
                        <span className="text-accent font-semibold">{currentTabSettings.brightness}%</span>
                      </div>
                      <input
                        type="range"
                        min="70"
                        max="130"
                        value={currentTabSettings.brightness}
                        onChange={(e) => handleChange("brightness", Number(e.target.value))}
                        className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>

                  {/* Color Mode Toggle */}
                  <div className="pt-2 flex items-center justify-between border-t border-border/40">
                    <span className="text-[11px] text-fg-muted">Color Treatment</span>
                    <button
                      type="button"
                      onClick={() => handleChange("isGrayscale", !currentTabSettings.isGrayscale)}
                      className="rounded border border-border px-3 py-1 text-[11px] font-mono hover:border-accent hover:text-accent transition-colors"
                    >
                      {currentTabSettings.isGrayscale ? "⬛ Monochrome B&W" : "🌈 Authentic Color"}
                    </button>
                  </div>
                </div>
              </div>

              {/* ACTION: COPY ACTIVE TAB SETTINGS */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full rounded-xl border border-accent/40 bg-accent/10 py-2.5 text-xs font-mono font-semibold text-accent hover:bg-accent hover:text-white transition-all shadow-md active:scale-98"
                >
                  {copied
                    ? `✓ Copied ${activeTab.toUpperCase()} Settings JSON!`
                    : `Copy ${activeTab.toUpperCase()} Settings JSON`}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
