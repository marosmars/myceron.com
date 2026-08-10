"use client";

import { motion } from "framer-motion";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { useEffect, useState } from "react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// World map GeoJSON URL
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json";

/*
 * One palette, indexed by how far a node sits from the core: violet-indigo in
 * the middle, cooling through blue to cyan at the rim. The globe outline is
 * drawn in the same cyan, so the map reads as the outermost shell of the
 * network rather than an unrelated graphic.
 */
const LINK_COLORS = ["#6366f1", "#4f46e5", "#3b82f6", "#0ea5e9", "#06b6d4"];
const PACKET_COLORS = ["#c7d2fe", "#a5b4fc", "#93c5fd", "#7dd3fc", "#67e8f9"];
// [core, halo] per shell.
const NODE_COLORS: [string, string][] = [
  ["rgba(165,180,252,0.95)", "rgba(99,102,241,0.45)"],
  ["rgba(129,140,248,0.9)", "rgba(79,70,229,0.4)"],
  ["rgba(96,165,250,0.85)", "rgba(59,130,246,0.35)"],
  ["rgba(56,189,248,0.8)", "rgba(14,165,233,0.3)"],
  ["rgba(103,232,249,0.75)", "rgba(6,182,212,0.25)"],
];

export default function HomePage() {
  const [isMobile, setIsMobile] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsLargeScreen(window.innerWidth >= 1280);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Mycelium-inspired background */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Base gradient. Cooler and deeper than a flat black so the indigo
            core and the cyan rim both have somewhere to sit. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#161a35_0%,_#0b0d1a_45%,_#06070d_100%)]" />

        {/* Ambient orbs: indigo overhead, sky on the right, cyan pooling at the
            bottom - the same core-to-rim ramp as the network. Sized in vw so a
            phone gets the same composition rather than a crop of it. */}
        <div
          className="orb orb-a"
          style={{
            top: "-28vw",
            left: "6%",
            width: "min(115vw, 1000px)",
            height: "min(115vw, 1000px)",
            background:
              "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.30) 0%, rgba(79,70,229,0.16) 32%, rgba(49,46,129,0.05) 58%, transparent 75%)",
          }}
        />
        <div
          className="orb orb-b"
          style={{
            top: "18%",
            right: "-26vw",
            width: "min(95vw, 820px)",
            height: "min(95vw, 820px)",
            background:
              "radial-gradient(circle at 50% 50%, rgba(14,165,233,0.22) 0%, rgba(2,132,199,0.11) 35%, transparent 72%)",
          }}
        />
        <div
          className="orb orb-c"
          style={{
            bottom: "-30vw",
            left: "-18vw",
            width: "min(110vw, 950px)",
            height: "min(110vw, 950px)",
            background:
              "radial-gradient(circle at 50% 50%, rgba(6,182,212,0.18) 0%, rgba(8,145,178,0.09) 38%, transparent 74%)",
          }}
        />
        {/* A warmer violet, desktop only: it fills the gap between the indigo
            and cyan orbs that only opens up on a wide viewport. */}
        <div
          className="orb orb-b hidden md:block"
          style={{
            top: "42%",
            left: "12%",
            width: "min(60vw, 560px)",
            height: "min(60vw, 560px)",
            animationDelay: "-12s",
            background:
              "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.16) 0%, rgba(109,40,217,0.08) 40%, transparent 72%)",
          }}
        />

        {/* World Map Outline - Terra theme */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible will-change-transform" style={{ zIndex: 4 }}>
          <div className="w-[200vw] h-[200vw] md:w-[140vw] md:h-[140vw] opacity-[0.45]" style={{ transform: 'translateZ(0)' }}>
            <ComposableMap
              projection="geoOrthographic"
              projectionConfig={{
                rotate: [-19, -48.5, 0],  // Centered on Slovakia
                scale: 350,
              }}
              style={{ width: "100%", height: "100%" }}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth={0.3}
                    />
                  ))
                }
              </Geographies>
            </ComposableMap>
          </div>
        </div>

        {/* Mycelium Network - Spores connected by growing lines */}
        {(() => {
          // Globe-shaped spore arrangement - terra (earth) theme
          // Spores positioned within the globe boundaries
          const centerX = 50;
          const centerY = 50;
          // Radii scale based on screen size - larger and further apart on big screens
          const scale = isLargeScreen ? 1.6 : isMobile ? 1.5 : 1;
          const r1 = 5 * scale;   // Inner shell radius
          const r2 = 11 * scale;  // Middle shell radius
          const r3 = 17 * scale;  // Outer shell radius (near globe edge)
          const r4 = 22 * scale;  // Outermost (still within globe)
          // Spore size multiplier
          const sizeScale = isLargeScreen ? 1.8 : isMobile ? 0.5 : 1;

          const allSpores = [
            // Core - center of the globe
            { id: 0, x: centerX, y: centerY, size: 14, wave: 0 },
            // Inner shell - close to center, larger (front of globe)
            { id: 1, x: centerX - r1 * 1.2, y: centerY - r1, size: 11, wave: 1 },
            { id: 2, x: centerX + r1, y: centerY - r1 * 1.3, size: 12, wave: 1 },
            { id: 3, x: centerX + r1 * 1.4, y: centerY + r1 * 0.8, size: 11, wave: 1 },
            { id: 4, x: centerX - r1 * 0.9, y: centerY + r1 * 1.4, size: 10, wave: 1 },
            // Middle shell - globe surface
            { id: 5, x: centerX - r2 * 1.2, y: centerY - r2 * 0.8, size: 9, wave: 2 },
            { id: 6, x: centerX - r2 * 0.3, y: centerY - r2 * 1.2, size: 10, wave: 2 },
            { id: 7, x: centerX + r2 * 0.8, y: centerY - r2 * 1.1, size: 9, wave: 2 },
            { id: 8, x: centerX + r2 * 1.3, y: centerY - r2 * 0.3, size: 10, wave: 2 },
            { id: 9, x: centerX + r2 * 1.2, y: centerY + r2 * 0.8, size: 9, wave: 2 },
            { id: 10, x: centerX + r2 * 0.4, y: centerY + r2 * 1.2, size: 10, wave: 2 },
            { id: 11, x: centerX - r2 * 0.7, y: centerY + r2 * 1.15, size: 9, wave: 2 },
            { id: 12, x: centerX - r2 * 1.35, y: centerY + r2 * 0.4, size: 9, wave: 2 },
            // Outer shell - edge of globe (appears smaller/further)
            { id: 13, x: centerX - r3 * 1.2, y: centerY - r3 * 0.75, size: 7, wave: 3 },
            { id: 14, x: centerX - r3 * 0.5, y: centerY - r3 * 1.1, size: 7, wave: 3 },
            { id: 15, x: centerX + r3 * 0.35, y: centerY - r3 * 1.2, size: 8, wave: 3 },
            { id: 16, x: centerX + r3 * 1.05, y: centerY - r3 * 0.75, size: 7, wave: 3 },
            { id: 17, x: centerX + r3 * 1.3, y: centerY - r3 * 0.1, size: 7, wave: 3 },
            { id: 18, x: centerX + r3 * 1.2, y: centerY + r3 * 0.7, size: 8, wave: 3 },
            { id: 19, x: centerX + r3 * 0.7, y: centerY + r3 * 1.15, size: 7, wave: 3 },
            { id: 20, x: centerX - r3 * 0.15, y: centerY + r3 * 1.25, size: 7, wave: 3 },
            { id: 21, x: centerX - r3 * 0.85, y: centerY + r3 * 1.05, size: 8, wave: 3 },
            { id: 22, x: centerX - r3 * 1.3, y: centerY + r3 * 0.4, size: 7, wave: 3 },
            { id: 23, x: centerX - r3 * 1.4, y: centerY - r3 * 0.25, size: 7, wave: 3 },
            // Atmosphere - faint outer glow extending beyond globe
            { id: 24, x: centerX - r4 * 1.2, y: centerY - r4 * 0.7, size: 5, wave: 4 },
            { id: 25, x: centerX - r4 * 0.25, y: centerY - r4 * 1.15, size: 5, wave: 4 },
            { id: 26, x: centerX + r4 * 0.65, y: centerY - r4 * 1.1, size: 6, wave: 4 },
            { id: 27, x: centerX + r4 * 1.25, y: centerY - r4 * 0.4, size: 5, wave: 4 },
            { id: 28, x: centerX + r4 * 1.3, y: centerY + r4 * 0.45, size: 5, wave: 4 },
            { id: 29, x: centerX + r4 * 0.8, y: centerY + r4 * 1.15, size: 6, wave: 4 },
            { id: 30, x: centerX - r4 * 0.4, y: centerY + r4 * 1.25, size: 5, wave: 4 },
            { id: 31, x: centerX - r4 * 1.1, y: centerY + r4 * 0.85, size: 5, wave: 4 },
            { id: 32, x: centerX - r4 * 1.4, y: centerY, size: 5, wave: 4 },
          ];

          // Filter spores for mobile - only show waves 0-2 (core, inner, middle)
          const maxWave = isMobile ? 2 : 4;
          const spores = allSpores.filter(s => s.wave <= maxWave);
          const sporeIds = new Set(spores.map(s => s.id));

          // Connections: network wrapping around the globe
          const allConnections: [number, number][] = [
            // Core to inner shell
            [0, 1], [0, 2], [0, 3], [0, 4],
            // Inner shell connections (equator-like)
            [1, 2], [2, 3], [3, 4], [4, 1],
            // Inner to middle shell
            [1, 5], [1, 6], [2, 6], [2, 7], [2, 8],
            [3, 8], [3, 9], [3, 10], [4, 10], [4, 11], [4, 12], [1, 12],
            // Middle shell connections (latitude lines)
            [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 5],
            // Middle to outer shell
            [5, 13], [5, 23], [6, 13], [6, 14], [7, 14], [7, 15], [7, 16],
            [8, 16], [8, 17], [9, 17], [9, 18], [10, 18], [10, 19], [10, 20],
            [11, 20], [11, 21], [12, 21], [12, 22], [12, 23],
            // Outer shell connections (globe outline)
            [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19],
            [19, 20], [20, 21], [21, 22], [22, 23], [23, 13],
            // Outer to atmosphere
            [13, 24], [14, 25], [15, 25], [15, 26], [16, 26], [16, 27],
            [17, 27], [18, 28], [19, 28], [19, 29], [20, 29], [20, 30],
            [21, 30], [21, 31], [22, 31], [23, 32], [13, 24],
          ];

          // Filter connections to only include visible spores
          const connections = allConnections.filter(
            ([from, to]) => sporeIds.has(from) && sporeIds.has(to)
          );

          const getSpore = (id: number) => spores.find(s => s.id === id)!;

          // The network is drawn once on load (wave by wave, outward) and then
          // stays up: what animates afterwards is traffic on it, not the
          // network itself. The old version erased and regrew everything on a
          // 24s loop, which left the hero empty for part of every cycle.
          const waveDelay = 0.45; // stagger between shells during the initial draw

          return (
            <>
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
                style={{ zIndex: 5, transform: 'translateZ(0)' }}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="0.3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Links, then the packets travelling along them. Both layers
                    skip the glow filter on mobile - it is the single most
                    expensive thing on this page. */}
                <g filter={isMobile ? undefined : "url(#glow)"}>
                  {connections.map(([fromId, toId], i) => {
                    const from = getSpore(fromId);
                    const to = getSpore(toId);
                    // Add slight curve for organic feel - deterministic based on indices
                    const seed = (fromId * 7 + toId * 13 + i * 3) % 10;
                    const offsetX = ((seed / 10) - 0.5) * 5;
                    const offsetY = (((seed + 5) % 10 / 10) - 0.5) * 5;
                    const midX = (from.x + to.x) / 2 + offsetX;
                    const midY = (from.y + to.y) / 2 + offsetY;
                    const d = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;

                    // Depth decides the colour: indigo in the core, cyan at the rim.
                    const depth = Math.max(from.wave, to.wave);
                    // Varying width and opacity - outer connections much less visible
                    const baseWidth = 0.1 - depth * 0.02;
                    const widthVariation = ((i * 7) % 5) * 0.008;
                    const strokeW = Math.max(0.02, baseWidth + widthVariation);
                    const lineBaseOpacity = 0.22 - depth * 0.04;
                    const opacityVariation = ((i * 3) % 4) * 0.02;
                    const maxOpacity = Math.max(0.05, lineBaseOpacity + opacityVariation);

                    // One-time draw, staggered outward from the core.
                    const drawDelay = depth * waveDelay + (i % 4) * 0.08;

                    // Not every link carries traffic, and mobile carries less:
                    // a packet is an extra animated path each.
                    const carriesPacket = isMobile ? i % 4 === 0 : i % 2 === 0;
                    const packetDuration = 3.2 + (i % 5) * 0.6;
                    const packetDelay = drawDelay + 1.2 + (i % 7) * 0.9;

                    return (
                      <g key={`conn-${i}`}>
                        <motion.path
                          d={d}
                          stroke={LINK_COLORS[depth]}
                          strokeWidth={strokeW}
                          fill="none"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: maxOpacity }}
                          transition={{
                            pathLength: { duration: 1.6, ease: "easeOut", delay: drawDelay },
                            opacity: { duration: 1.2, delay: drawDelay },
                          }}
                        />
                        {carriesPacket && (
                          <motion.path
                            d={d}
                            pathLength={1}
                            stroke={PACKET_COLORS[depth]}
                            strokeWidth={strokeW * 2.2}
                            fill="none"
                            strokeLinecap="round"
                            /* pathLength=1 normalises the dash units, so the
                               packet is a 0.08-long dash and the offset is the
                               fraction of the link it has travelled. It must
                               run 0.08 -> -1.08: that puts the dash just off
                               the start at t=0 and fully past the end at t=1,
                               so it is invisible (not parked mid-link) during
                               repeatDelay. Linear, or it crawls at both ends
                               and reads as stuck. */
                            strokeDasharray="0.08 1"
                            opacity={Math.max(0.25, 0.75 - depth * 0.12)}
                            initial={{ strokeDashoffset: 0.08 }}
                            animate={{ strokeDashoffset: -1.08 }}
                            transition={{
                              duration: packetDuration,
                              repeat: Infinity,
                              repeatDelay: 2.4 + (i % 6) * 1.1,
                              ease: "linear",
                              delay: packetDelay,
                            }}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Spore nodes: fade in with their shell, then breathe and drift.
                  Only opacity and transform animate, so every node stays on the
                  compositor - the old box-shadow keyframes did not. */}
              {spores.map((spore, i) => {
                const sporeDelay = spore.wave * waveDelay + (i % 4) * 0.12;
                const displaySize = spore.size * 2.5 * sizeScale; // Scale based on screen size
                const restOpacity = Math.max(0.18, 0.5 - spore.wave * 0.07);
                const peakOpacity = Math.min(0.95, restOpacity + 0.28);

                // Deterministic drift, a couple of pixels either way.
                const driftX = (((spore.id * 13) % 7) - 3) * (isMobile ? 0.6 : 1.4);
                const driftY = (((spore.id * 29) % 5) - 2) * (isMobile ? 0.6 : 1.4);

                const [core, halo] = NODE_COLORS[spore.wave];

                return (
                  <motion.div
                    key={`spore-${spore.id}`}
                    className="absolute rounded-full will-change-transform"
                    style={{
                      left: `${spore.x}%`,
                      top: `${spore.y}%`,
                      width: displaySize,
                      height: displaySize,
                      marginLeft: -displaySize / 2,
                      marginTop: -displaySize / 2,
                      background: `radial-gradient(circle, ${core} 0%, ${halo} 45%, transparent 72%)`,
                      boxShadow: `0 0 ${displaySize * 0.55}px ${halo}`,
                      zIndex: 6,
                    }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{
                      opacity: [restOpacity, peakOpacity, restOpacity],
                      scale: [1, 1.12, 1],
                      x: [0, driftX, 0],
                      y: [0, driftY, 0],
                    }}
                    transition={{
                      opacity: {
                        duration: 5 + (spore.id % 5) * 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: sporeDelay,
                      },
                      scale: {
                        duration: 6 + (spore.id % 4) * 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: sporeDelay,
                      },
                      x: {
                        duration: 15 + (spore.id % 6),
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      y: {
                        duration: 18 + (spore.id % 5),
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  />
                );
              })}
            </>
          );
        })()}

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-20" />

        {/* Film grain - kills gradient banding, adds texture */}
        <div className="absolute inset-0 noise-overlay" />

        {/* Vignette: darkens the corners so the orbs read as light in the
            middle distance instead of blobs pinned to the edges. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_45%,_rgba(4,5,12,0.55)_78%,_rgba(4,5,12,0.85)_100%)]" />

        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#06070d]/40 to-[#06070d]/85" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section. `relative` matters: the scroll indicator inside is
            absolutely positioned, and without it the indicator anchors to the
            whole content wrapper - i.e. the bottom of the page. */}
        <section className="relative min-h-svh flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
          {/* Spotlight pool behind the hero copy */}
          <div className="pointer-events-none absolute left-1/2 top-[38%] w-[min(90vw,900px)] h-[min(60vw,520px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(129,140,248,0.13),transparent)]" />

          <motion.div
            animate="visible"
            className="flex flex-col items-center max-w-5xl mx-auto text-center"
            initial="hidden"
            variants={staggerContainer}
          >
            {/* Eyebrow */}
            <motion.div className="mb-6 md:mb-8" variants={fadeIn}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                </span>
                <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-slate-300">
                  Software · AI · Networks
                </span>
              </span>
            </motion.div>

            {/* Logo: letters blur in one by one. The gradient fill is
                white-to-slate, so it reads as lit metal rather than a colour
                effect; the glow comes from a text-shadow on the container. */}
            <motion.div
              className="flex flex-row items-center justify-center mb-6 md:mb-8"
              variants={scaleIn}
            >
              <span className="sr-only">Myceron</span>
              <span
                aria-hidden="true"
                className="font-mono tracking-[.12em] md:tracking-[.18em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold"
                style={{ textShadow: "0 0 80px rgba(129,140,248,0.35)" }}
              >
                {"Myceron".split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    className="inline-block bg-linear-to-b from-white via-white to-slate-400 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 26, filter: "blur(14px)" }}
                    transition={{
                      duration: 0.7,
                      delay: 0.2 + i * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.div className="mb-6 md:mb-8" variants={fadeInUp}>
              <h1 className="font-mono font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight">
                <span className="gradient-text">
                  Engineering Scalable Solutions
                  <br />
                  That Drive Real Results
                </span>
              </h1>
            </motion.div>

            {/* Decorative line with glow */}
            <motion.div className="relative mb-8 md:mb-10" variants={fadeIn}>
              <div className="w-32 md:w-48 h-px bg-linear-to-r from-transparent via-indigo-400 to-transparent" />
              <div className="absolute inset-0 w-32 md:w-48 h-px bg-linear-to-r from-transparent via-cyan-300 to-transparent blur-sm" />
            </motion.div>

            {/* Description */}
            <motion.div
              className="space-y-5 max-w-2xl lg:max-w-3xl px-2"
              variants={staggerContainer}
            >
              <motion.p
                className="font-mono text-sm md:text-base text-slate-200 leading-relaxed"
                variants={fadeInUp}
              >
                Myceron is a technology company specializing in the development
                of high-scale enterprise networking applications and
                consumer-facing solutions designed to convert engagement into
                measurable outcomes.
              </motion.p>
              <motion.p
                className="font-mono text-sm md:text-base text-slate-300/80 leading-relaxed"
                variants={fadeInUp}
              >
                With deep expertise in scalable infrastructure and a
                results-driven approach to software design, we build systems
                that meet the demands of enterprise environments while
                delivering AI-powered experiences that turn users into
                customers.
              </motion.p>
            </motion.div>

            {/* CTA row */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 mt-8 md:mt-10"
              variants={fadeInUp}
            >
              <a
                className="shine-effect group inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-indigo-600 to-indigo-500 px-6 py-3 font-mono text-sm text-white transition-all duration-300 hover:from-indigo-500 hover:to-cyan-500"
                href="#portfolio"
              >
                <span>See our work</span>
                <svg
                  className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-6 py-3 font-mono text-sm text-slate-200 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 hover:text-white"
                href="#contact"
              >
                Get in touch
              </a>
            </motion.div>

            {/* Stats/Features - Cards style */}
            <motion.div
              className="grid grid-cols-3 gap-3 md:gap-6 mt-12 md:mt-16 w-full max-w-2xl"
              variants={staggerContainer}
            >
              {[
                {
                  label: "Enterprise",
                  value: "Scale",
                  icon: (
                    <svg
                      className="w-5 h-5 md:w-6 md:h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                      />
                    </svg>
                  ),
                },
                {
                  label: "AI",
                  value: "Powered",
                  icon: (
                    <svg
                      className="w-5 h-5 md:w-6 md:h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                      />
                    </svg>
                  ),
                },
                {
                  label: "Results",
                  value: "Driven",
                  icon: (
                    <svg
                      className="w-5 h-5 md:w-6 md:h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                      />
                    </svg>
                  ),
                },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  className="group relative transition-transform duration-300 hover:-translate-y-1"
                  variants={fadeInUp}
                >
                  {/* Gradient border: a 1px gradient shell around a solid card.
                      Sharper than the old blurred-glow-behind approach and
                      much cheaper than blur-xl. */}
                  <div className="rounded-2xl bg-linear-to-br from-white/15 via-indigo-500/25 to-cyan-400/25 p-px">
                    <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#0a0c16]/85 p-4 md:p-5 text-center backdrop-blur-sm">
                      <div className="absolute inset-0 bg-[radial-gradient(120px_60px_at_50%_0%,rgba(56,189,248,0.14),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative">
                        <div className="text-cyan-300 mb-2 flex justify-center">
                          {stat.icon}
                        </div>
                        <div className="font-mono text-sm md:text-lg font-bold text-white mb-1">
                          {stat.value}
                        </div>
                        <div className="font-mono text-[10px] md:text-xs text-slate-400 uppercase tracking-wider">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0 }}
              transition={{
                delay: 2,
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileInView={{ opacity: 1 }}
            >
              <div className="flex flex-col items-center gap-2">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                  Scroll
                </span>
                <div className="w-5 h-8 border border-slate-700 rounded-full flex justify-center">
                  <motion.div
                    animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
                    className="w-1 h-2 bg-cyan-400 rounded-full mt-1.5"
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Portfolio Section */}
        <section
          className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative scroll-mt-8"
          id="portfolio"
        >
          {/* Section background accent */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

          <motion.div
            className="max-w-5xl mx-auto relative"
            initial="hidden"
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            whileInView="visible"
          >
            {/* Section Header */}
            <motion.div
              className="text-center mb-12 md:mb-16"
              variants={fadeInUp}
            >
              <h2 className="font-mono text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Portfolio
              </h2>
              <p className="font-mono text-slate-300/80 text-sm md:text-base max-w-md mx-auto">
                A selection of our work
              </p>
            </motion.div>

            {/* Portfolio Grid */}
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
              variants={staggerContainer}
            >
              {/* Garden Designer Card */}
              <motion.div variants={scaleIn}>
                <PortfolioCard
                  description="AI-powered garden visualization tool. Describe your vision and generate realistic design renders for your outdoor space."
                  href="https://www.gardendesigner.ai"
                  image="/gd.jpeg"
                  status="live"
                  tags={["Generative AI", "Computer Vision", "SaaS"]}
                  title="Gardendesigner.ai"
                />
              </motion.div>

              {/* Curb Appeal Designer Card */}
              <motion.div variants={scaleIn}>
                <PortfolioCard
                  description="AI curb appeal reports for homeowners and agents. One photo of the front of a house returns ranked improvements with real cost estimates, rendered on the house itself."
                  href="https://curbappealdesigner.com"
                  image="/cad.jpeg"
                  status="live"
                  tags={["Generative AI", "Real Estate", "SaaS"]}
                  title="Curbappealdesigner.com"
                />
              </motion.div>

              {/* Network Automation Services Card */}
              <motion.div className="lg:col-span-2" variants={scaleIn}>
                <ServiceCard
                  description="Consulting and engineering support for service provider and enterprise networks. Automation, orchestration and systems integration work, from proof of concept through to something you can run in production, plus long-term support for what we build."
                  tags={[
                    "Network Automation",
                    "Orchestration",
                    "Integration",
                    "Support & Consulting",
                  ]}
                  title="Network Automation & Support"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section
          className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-8"
          id="contact"
        >
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            viewport={{ once: true }}
            whileInView="visible"
          >
            <motion.div
              className="relative bg-linear-to-br from-indigo-950/20 to-slate-950/50 border border-indigo-500/10 rounded-2xl p-8 md:p-10 backdrop-blur-sm"
              variants={scaleIn}
            >
              <div className="relative">
                <h3 className="font-mono text-xl md:text-2xl font-bold text-white mb-3">
                  Get in Touch
                </h3>
                <p className="font-mono text-slate-300/80 text-sm mb-6 max-w-md mx-auto">
                  Interested in working together? We&apos;d like to hear from you.
                </p>
                <a
                  className="inline-flex items-center gap-2 font-mono text-sm bg-linear-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-500 text-white px-5 py-2.5 rounded-lg transition-all duration-300 group"
                  href="mailto:myceron@myceron.com"
                >
                  <span>Contact Us</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="relative py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <motion.div
            className="max-w-5xl mx-auto"
            initial="hidden"
            viewport={{ once: true }}
            whileInView="visible"
          >
            <motion.div
              className="flex flex-col md:flex-row items-center justify-between gap-6"
              variants={staggerContainer}
            >
              {/* Logo & Copyright */}
              <motion.div
                className="flex flex-col items-center md:items-start gap-3"
                variants={fadeInUp}
              >
                <span className="font-mono text-base font-bold text-white">
                  Myceron
                </span>
                <p className="font-mono text-xs text-slate-600">
                  &copy; {new Date().getFullYear()} Myceron. All rights
                  reserved.
                </p>
              </motion.div>

              {/* Contact */}
              <motion.div
                className="flex items-center gap-4"
                variants={fadeInUp}
              >
                <a
                  className="font-mono text-slate-400 hover:text-cyan-300 transition-colors text-sm"
                  href="mailto:myceron@myceron.com"
                >
                  myceron@myceron.com
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
  tags: string[];
}

/**
 * Services rather than a product: no screenshot to show, so the card carries a
 * node-graph motif instead of the image slot PortfolioCard uses.
 */
function ServiceCard({ title, description, tags }: ServiceCardProps) {
  return (
    <div className="relative group rounded-2xl overflow-hidden transition-all duration-500 h-full">
      <div className="absolute inset-0 bg-linear-to-br from-slate-900/90 to-slate-950/90" />
      <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-cyan-400/30 transition-colors duration-500" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-linear-to-br from-indigo-500/12 to-cyan-500/12" />
      </div>

      <div className="relative p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
            <h3 className="font-mono text-lg sm:text-xl md:text-2xl font-bold text-white min-w-0 break-words">
              {title}
            </h3>
            <div className="flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-400/25 rounded-full px-2 py-0.5">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              <span className="font-mono text-[10px] text-cyan-300 uppercase">
                Services
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] md:text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="font-mono text-sm leading-relaxed text-slate-300/80 mb-5">
            {description}
          </p>

          <a
            className="inline-flex items-center gap-2 font-mono text-sm text-cyan-300 hover:text-cyan-200 transition-colors group/link"
            href="mailto:myceron@myceron.com?subject=Network%20automation%20enquiry"
          >
            <span>Talk to us</span>
            <svg
              className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M17 8l4 4m0 0l-4 4m4-4H3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </a>
        </div>

        {/* Node-graph motif, echoing the mycelium network in the hero */}
        <div className="hidden md:block shrink-0 w-48 lg:w-60">
          <svg
            aria-hidden="true"
            className="w-full h-auto text-cyan-400/60"
            viewBox="0 0 120 100"
          >
            <g stroke="currentColor" strokeWidth={0.7} opacity={0.5}>
              <path d="M20 20 L60 50 L100 20 M20 80 L60 50 L100 80 M20 20 L20 80 M100 20 L100 80 M60 50 L60 12 M60 50 L60 88" />
            </g>
            {[
              [60, 50, 4],
              [20, 20, 3],
              [100, 20, 3],
              [20, 80, 3],
              [100, 80, 3],
              [60, 12, 2.2],
              [60, 88, 2.2],
            ].map(([cx, cy, r]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                fill="currentColor"
                r={r}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

interface PortfolioCardProps {
  title: string;
  description: string;
  image: string;
  href?: string;
  status: "live" | "coming";
  tags: string[];
}

function PortfolioCard({
  title,
  description,
  image,
  href,
  status,
  tags,
}: PortfolioCardProps) {
  const isLive = status === "live";

  const cardContent = (
    <div
      className={`relative group rounded-2xl overflow-hidden transition-all duration-500 h-full ${
        isLive ? "cursor-pointer" : "opacity-40"
      }`}
    >
      {/* Background */}
      <div
        className={`absolute inset-0 ${
          isLive
            ? "bg-linear-to-br from-slate-900/90 to-slate-950/90"
            : "bg-slate-900/50"
        }`}
      />

      {/* Border glow on hover */}
      {isLive && (
        <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-cyan-400/30 transition-colors duration-500" />
      )}

      {/* Hover glow effect */}
      {isLive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-linear-to-br from-indigo-500/12 to-cyan-500/12" />
        </div>
      )}

      <div className="relative p-6 md:p-7 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          {/* min-w-0 + flex-wrap + break-words: a title like
              "Curbappealdesigner.com" is a single unbreakable token, so
              without all three it pushes itself and the Live pill straight
              through the right edge of the card on narrow screens. */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
              <h3
                className={`font-mono text-lg sm:text-xl md:text-2xl font-bold min-w-0 break-words ${
                  isLive ? "text-white" : "text-slate-600 blur-[2px]"
                }`}
              >
                {title}
              </h3>
              {isLive && (
                <div className="flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-400/25 rounded-full px-2 py-0.5">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="font-mono text-[10px] text-cyan-300 uppercase">
                    Live
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={`font-mono text-[10px] md:text-xs px-2.5 py-1 rounded-full ${
                    isLive
                      ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                      : "bg-slate-800/50 text-slate-600"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          className={`font-mono text-sm leading-relaxed mb-5 grow ${
            isLive ? "text-slate-300/80" : "text-slate-700 blur-[2px]"
          }`}
        >
          {description}
        </p>

        {/* Image */}
        <div
          className={`relative rounded-xl overflow-hidden ${
            isLive ? "" : "blur-md opacity-30"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={title}
            className={`w-full h-44 md:h-52 object-cover transition-transform duration-700 ${
              isLive ? "group-hover:scale-105" : ""
            }`}
            src={image}
          />
          {isLive && (
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
          )}

          {/* Visit CTA overlay */}
          {isLive && (
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="font-mono text-sm text-white/80 group-hover:text-white transition-colors">
                View Project
              </span>
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                <svg
                  className="w-4 h-4 text-white transform group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (isLive && href) {
    return (
      <a
        className="block h-full"
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
