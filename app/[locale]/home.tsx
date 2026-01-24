"use client";

import { Image } from "@heroui/image";
import { Link } from "@heroui/link";
import { motion } from "framer-motion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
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
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Mycelium-inspired background */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Base dark gradient with earthy undertones */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a1a2e_0%,_#0d0d12_40%,_#080808_100%)]" />

        {/* Glowing orbs - blue/indigo theme */}
        <div className="absolute -top-20 left-1/3 w-[500px] h-[500px] md:w-[800px] md:h-[600px] bg-indigo-600/25 rounded-full blur-[150px] animate-pulse-glow" />
        <div
          className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-violet-600/15 rounded-full blur-[100px] animate-pulse-glow"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="hidden md:block absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-indigo-500/15 rounded-full blur-[80px] animate-pulse-glow"
          style={{ animationDelay: "3s" }}
        />

        {/* Mycelium Network - Spores connected by growing lines */}
        {(() => {
          // Define spore positions with wave number - organic, asymmetric placement
          const spores = [
            { id: 0, x: 48, y: 52, size: 12, wave: 0 },   // Center (slightly off-center)
            // Wave 1: scattered close neighbors
            { id: 1, x: 38, y: 44, size: 9, wave: 1 },
            { id: 2, x: 55, y: 38, size: 10, wave: 1 },
            { id: 3, x: 62, y: 58, size: 8, wave: 1 },
            // Wave 2: further out, irregular spacing
            { id: 4, x: 28, y: 35, size: 9, wave: 2 },
            { id: 5, x: 44, y: 24, size: 8, wave: 2 },
            { id: 6, x: 68, y: 32, size: 10, wave: 2 },
            { id: 7, x: 78, y: 52, size: 8, wave: 2 },
            { id: 8, x: 72, y: 72, size: 9, wave: 2 },
            { id: 9, x: 52, y: 68, size: 8, wave: 2 },
            { id: 10, x: 32, y: 62, size: 9, wave: 2 },
            // Wave 3: outer scattered nodes + edge nodes
            { id: 11, x: 15, y: 28, size: 7, wave: 3 },
            { id: 12, x: 32, y: 12, size: 8, wave: 3 },
            { id: 13, x: 58, y: 8, size: 7, wave: 3 },
            { id: 14, x: 82, y: 22, size: 8, wave: 3 },
            { id: 15, x: 92, y: 48, size: 7, wave: 3 },
            { id: 16, x: 88, y: 75, size: 8, wave: 3 },
            { id: 17, x: 65, y: 88, size: 7, wave: 3 },
            { id: 18, x: 38, y: 85, size: 8, wave: 3 },
            { id: 19, x: 18, y: 72, size: 7, wave: 3 },
            { id: 20, x: 8, y: 45, size: 8, wave: 3 },
            // Wave 4: edge spores
            { id: 21, x: 3, y: 18, size: 6, wave: 4 },
            { id: 22, x: 18, y: 5, size: 7, wave: 4 },
            { id: 23, x: 45, y: 2, size: 6, wave: 4 },
            { id: 24, x: 75, y: 4, size: 7, wave: 4 },
            { id: 25, x: 95, y: 15, size: 6, wave: 4 },
            { id: 26, x: 98, y: 38, size: 7, wave: 4 },
            { id: 27, x: 97, y: 65, size: 6, wave: 4 },
            { id: 28, x: 95, y: 88, size: 7, wave: 4 },
            { id: 29, x: 78, y: 96, size: 6, wave: 4 },
            { id: 30, x: 52, y: 98, size: 7, wave: 4 },
            { id: 31, x: 25, y: 95, size: 6, wave: 4 },
            { id: 32, x: 5, y: 85, size: 7, wave: 4 },
            { id: 33, x: 2, y: 58, size: 6, wave: 4 },
          ];

          // Connections: organic network growth from center outward
          const connections = [
            // Wave 0 -> Wave 1 (center to close neighbors)
            [0, 1], [0, 2], [0, 3],
            // Wave 1 -> Wave 1 (some interconnections)
            [1, 2], [2, 3],
            // Wave 1 -> Wave 2 (spreading outward)
            [1, 4], [1, 5], [2, 5], [2, 6],
            [3, 7], [3, 8], [3, 9],
            [1, 10],
            // Wave 2 -> Wave 2 (lateral connections)
            [4, 5], [6, 7], [8, 9], [9, 10], [10, 4],
            // Wave 2 -> Wave 3 (reaching edges)
            [4, 11], [4, 20], [5, 12], [5, 13],
            [6, 13], [6, 14], [7, 14], [7, 15],
            [8, 15], [8, 16], [8, 17],
            [9, 17], [9, 18], [10, 18], [10, 19],
            [11, 20],
            // Wave 3 -> Wave 4 (to screen edges)
            [11, 21], [12, 22], [12, 23], [13, 23], [13, 24],
            [14, 24], [14, 25], [15, 26], [15, 27],
            [16, 27], [16, 28], [17, 28], [17, 29],
            [18, 30], [18, 31], [19, 31], [19, 32],
            [20, 32], [20, 33], [11, 21],
          ];

          const getSpore = (id: number) => spores.find(s => s.id === id)!;

          // Timing: slower growth, total cycle 24s
          const waveDelay = 3; // seconds between waves (slower)
          const totalDuration = 24; // total cycle duration

          return (
            <>
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 5 }}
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

                {/* Connection lines between spores */}
                <g filter="url(#glow)">
                  {connections.map(([fromId, toId], i) => {
                    const from = getSpore(fromId);
                    const to = getSpore(toId);
                    // Add slight curve for organic feel - deterministic based on indices
                    const seed = (fromId * 7 + toId * 13 + i * 3) % 10;
                    const offsetX = ((seed / 10) - 0.5) * 5;
                    const offsetY = (((seed + 5) % 10 / 10) - 0.5) * 5;
                    const midX = (from.x + to.x) / 2 + offsetX;
                    const midY = (from.y + to.y) / 2 + offsetY;

                    // Connection starts growing when source spore's wave completes
                    const connectionDelay = from.wave * waveDelay + (i % 4) * 0.2;
                    // Fade from center outward
                    const fadeStartRatio = 0.55 + from.wave * 0.05;
                    // Varying width and opacity - outer connections much less visible
                    const baseWidth = 0.1 - from.wave * 0.02;
                    const widthVariation = ((i * 7) % 5) * 0.008;
                    const strokeW = Math.max(0.02, baseWidth + widthVariation);
                    const lineBaseOpacity = 0.25 - from.wave * 0.05;
                    const opacityVariation = ((i * 3) % 4) * 0.02;
                    const maxOpacity = Math.max(0.05, lineBaseOpacity + opacityVariation);

                    return (
                      <motion.path
                        key={`conn-${i}`}
                        d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                        stroke={i % 3 === 0 ? "#4338ca" : i % 3 === 1 ? "#6366f1" : "#3730a3"}
                        strokeWidth={strokeW}
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: [0, 1, 1, 1, 0],
                          opacity: [0, maxOpacity, maxOpacity, maxOpacity, 0],
                        }}
                        transition={{
                          duration: totalDuration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          times: [0, 0.15, fadeStartRatio, 0.9, 1],
                          delay: connectionDelay,
                        }}
                      />
                    );
                  })}
                </g>
              </svg>

              {/* Spore nodes */}
              {spores.map((spore, i) => {
                // Spore activates when connections reach it (based on wave)
                const sporeDelay = spore.wave * waveDelay + (i % 4) * 0.15;
                // Fade timing: center fades first
                const fadeStartRatio = 0.55 + spore.wave * 0.05;
                // Spore visibility - always visible, glows when connected
                const baseOpacity = 0.35 - spore.wave * 0.05;
                const activeOpacity = 0.6;
                const displaySize = spore.size * 2.5; // Much larger base size

                return (
                  <motion.div
                    key={`spore-${spore.id}`}
                    className="absolute rounded-full"
                    style={{
                      left: `${spore.x}%`,
                      top: `${spore.y}%`,
                      width: displaySize,
                      height: displaySize,
                      marginLeft: -displaySize / 2,
                      marginTop: -displaySize / 2,
                      background: `radial-gradient(circle, rgba(99,102,241,0.8) 0%, rgba(67,56,202,0.4) 50%, transparent 75%)`,
                      zIndex: 6,
                    }}
                    animate={{
                      scale: [0.5, 0.5, 1.3, 1.15, 1.3, 1.15, 1.3, 1, 0.6, 0.5],
                      opacity: [baseOpacity, baseOpacity, activeOpacity, activeOpacity * 0.9, activeOpacity, activeOpacity * 0.9, activeOpacity, activeOpacity * 0.8, baseOpacity * 1.1, baseOpacity],
                      boxShadow: [
                        `0 0 ${displaySize * 0.3}px rgba(99,102,241,0.2)`,
                        `0 0 ${displaySize * 0.3}px rgba(99,102,241,0.2)`,
                        `0 0 ${displaySize}px rgba(129,140,248,0.6), 0 0 ${displaySize * 2}px rgba(99,102,241,0.3)`,
                        `0 0 ${displaySize * 0.7}px rgba(129,140,248,0.45), 0 0 ${displaySize * 1.5}px rgba(99,102,241,0.2)`,
                        `0 0 ${displaySize}px rgba(129,140,248,0.6), 0 0 ${displaySize * 2}px rgba(99,102,241,0.3)`,
                        `0 0 ${displaySize * 0.7}px rgba(129,140,248,0.45), 0 0 ${displaySize * 1.5}px rgba(99,102,241,0.2)`,
                        `0 0 ${displaySize}px rgba(129,140,248,0.6), 0 0 ${displaySize * 2}px rgba(99,102,241,0.3)`,
                        `0 0 ${displaySize * 0.5}px rgba(129,140,248,0.35)`,
                        `0 0 ${displaySize * 0.3}px rgba(99,102,241,0.25)`,
                        `0 0 ${displaySize * 0.3}px rgba(99,102,241,0.2)`,
                      ],
                    }}
                    transition={{
                      duration: totalDuration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      times: [0, 0.08, 0.15, 0.25, 0.35, 0.45, fadeStartRatio, 0.75, 0.9, 1],
                      delay: sporeDelay,
                    }}
                  />
                );
              })}
            </>
          );
        })()}

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-20" />

        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0f]/40 to-[#0a0a0f]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            animate="visible"
            className="flex flex-col items-center max-w-5xl mx-auto text-center"
            initial="hidden"
            variants={staggerContainer}
          >
            {/* Logo */}
            <motion.div
              className="flex flex-row items-end justify-center mb-6 md:mb-8"
              variants={scaleIn}
            >
              <div className="relative">
                <Image
                  alt="Myceron Logo"
                  className="min-w-20 max-w-20 md:min-w-32 md:max-w-32 lg:min-w-40 lg:max-w-40 h-auto"
                  src="/myceron_favico2_crop_transp.png"
                />
                <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full -z-10 scale-150" />
              </div>
              <span className="font-mono tracking-[.12em] md:tracking-[.18em] text-3xl md:text-5xl lg:text-6xl font-extrabold mb-2 md:mb-3 lg:mb-5 ml-[-2px] md:ml-[-4px] text-white">
                yceron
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
              <div className="w-32 md:w-48 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              <div className="absolute inset-0 w-32 md:w-48 h-px bg-gradient-to-r from-transparent via-indigo-400 to-transparent blur-sm" />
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
                className="font-mono text-sm md:text-base text-slate-400 leading-relaxed"
                variants={fadeInUp}
              >
                With deep expertise in scalable infrastructure and a
                results-driven approach to software design, we build systems
                that meet the demands of enterprise environments while
                delivering AI-powered experiences that turn users into
                customers.
              </motion.p>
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
                  className="relative group"
                  variants={fadeInUp}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl blur-xl group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-500" />
                  <div className="relative bg-white/[0.03] border border-white/10 rounded-xl p-4 md:p-5 text-center backdrop-blur-sm hover:border-indigo-500/30 transition-colors duration-300">
                    <div className="text-indigo-400 mb-2 flex justify-center">
                      {stat.icon}
                    </div>
                    <div className="font-mono text-sm md:text-lg font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[10px] md:text-xs text-slate-500 uppercase tracking-wider">
                      {stat.label}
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
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                  Scroll
                </span>
                <div className="w-5 h-8 border border-slate-700 rounded-full flex justify-center">
                  <motion.div
                    animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
                    className="w-1 h-2 bg-indigo-400 rounded-full mt-1.5"
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Portfolio Section */}
        <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative">
          {/* Section background accent */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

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
              <p className="font-mono text-slate-400 text-sm md:text-base max-w-md mx-auto">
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

              {/* Coming Soon Card */}
              <motion.div variants={scaleIn}>
                <PortfolioCard
                  description="New project in development."
                  image="/gd.jpeg"
                  status="coming"
                  tags={["Coming Soon"]}
                  title="New Project"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            viewport={{ once: true }}
            whileInView="visible"
          >
            <motion.div
              className="relative bg-gradient-to-br from-indigo-950/20 to-slate-950/50 border border-indigo-500/10 rounded-2xl p-8 md:p-10 backdrop-blur-sm"
              variants={scaleIn}
            >
              <div className="relative">
                <h3 className="font-mono text-xl md:text-2xl font-bold text-white mb-3">
                  Get in Touch
                </h3>
                <p className="font-mono text-slate-400 text-sm mb-6 max-w-md mx-auto">
                  Interested in working together? We&apos;d like to hear from you.
                </p>
                <Link
                  className="inline-flex items-center gap-2 font-mono text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg transition-all duration-300 group"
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
                </Link>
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
                <div className="flex items-end">
                  <Image
                    alt="Myceron Logo"
                    className="w-7 h-auto"
                    src="/myceron_favico2_crop_transp.png"
                  />
                  <span className="font-mono text-base font-bold ml-[-1px] text-white">
                    yceron
                  </span>
                </div>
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
                <Link
                  className="font-mono text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                  href="mailto:myceron@myceron.com"
                >
                  myceron@myceron.com
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </footer>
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
            ? "bg-gradient-to-br from-slate-900/90 to-slate-950/90"
            : "bg-slate-900/50"
        }`}
      />

      {/* Border glow on hover */}
      {isLive && (
        <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-indigo-500/30 transition-colors duration-500" />
      )}

      {/* Hover glow effect */}
      {isLive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10" />
        </div>
      )}

      <div className="relative p-6 md:p-7 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3
                className={`font-mono text-xl md:text-2xl font-bold ${
                  isLive ? "text-white" : "text-slate-600 blur-[2px]"
                }`}
              >
                {title}
              </h3>
              {isLive && (
                <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-2 py-0.5">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                  <span className="font-mono text-[10px] text-indigo-400 uppercase">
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
          className={`font-mono text-sm leading-relaxed mb-5 flex-grow ${
            isLive ? "text-slate-400" : "text-slate-700 blur-[2px]"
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
          <Image
            alt={title}
            className={`w-full h-44 md:h-52 object-cover transition-transform duration-700 ${
              isLive ? "group-hover:scale-105" : ""
            }`}
            src={image}
          />
          {isLive && (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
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
      <Link
        className="block h-full"
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
