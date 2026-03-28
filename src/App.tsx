import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Play, Globe, Hexagon, Box, Eye, Cpu, Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Menu, X, ScanLine, Network, Fingerprint } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValueEvent, useMotionValue, animate } from 'motion/react';

const AnimatedCounter = ({ from, to, suffix = "", prefix = "", decimals = 0 }: { from: number, to: number, suffix?: string, prefix?: string, decimals?: number }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      animate(count, to, { duration: 1.5, ease: "easeOut" });
    }
  }, [isInView, count, to]);

  return (
    <span ref={ref} className="inline-flex items-center tracking-tight">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

const ChipWrapper = ({ children, id, className = "", isFirst = false }: { children: React.ReactNode, id?: string, className?: string, isFirst?: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "400px" });

  // Track scroll progress for this specific chip container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  // Flow transformations mapping to the 96px connector line height
  // Staggered to create an unorganized natural data flow
  const pulse1Y = useTransform(scrollYProgress, [0, 0.8], [-10, 96]);
  const pulse1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.7, 0.8], [0, 0.8, 0.8, 0]);

  const pulse2Y = useTransform(scrollYProgress, [0.1, 0.9], [-10, 96]);
  const pulse2Opacity = useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.9], [0, 0.6, 0.6, 0]);

  const pulse3Y = useTransform(scrollYProgress, [0.3, 1], [-10, 96]);
  const pulse3Opacity = useTransform(scrollYProgress, [0.3, 0.4, 0.9, 1], [0, 0.9, 0.9, 0]);

  return (
    <div id={id} ref={containerRef} className={`relative w-full max-w-[1400px] mx-auto mt-24 mb-0 px-1 sm:px-2 md:px-12 pointer-events-none box-border ${className}`}>
      {/* Top Schematic Connector Line */}
      {!isFirst && (
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 flex flex-col items-center w-8 h-24 z-0">
          <div className="w-1.5 h-1.5 rounded-full border border-gray-400 bg-white z-10" />
          <div className="absolute top-1.5 bottom-1 w-[1px] bg-gradient-to-b from-gray-300 via-gray-400 to-gray-400 pointer-events-none" />
          <div className="absolute bottom-0 w-2 h-2 rounded-full border-[2px] border-gray-500 bg-[#f4f4f4] z-10" />

          {/* Scrolling Power Pulses */}
          {isInView && (
            <div className="absolute inset-x-0 inset-y-1 overflow-hidden pointer-events-none">
              <motion.div
                style={{ y: pulse1Y, opacity: pulse1Opacity }}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_2px_rgba(96,165,250,0.5)] will-change-transform"
              />
              <motion.div
                style={{ y: pulse2Y, opacity: pulse2Opacity }}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-4 bg-cyan-300 rounded-full shadow-[0_0_8px_2px_rgba(34,211,238,0.5)] will-change-transform"
              />
              <motion.div
                style={{ y: pulse3Y, opacity: pulse3Opacity }}
                className="absolute left-1/2 -translate-x-1/2 top-0 w-1 h-1 bg-white rounded-full shadow-[0_0_6px_1px_rgba(255,255,255,0.8)] will-change-transform"
              />
            </div>
          )}
        </div>
      )}

      {/* The Outer Silver Trace Hedges (Pins) */}
      <div className="absolute inset-0 z-0 px-1 sm:px-8 flex">
        {/* Left Vertical Trace */}
        <div className="absolute top-0 bottom-0 left-1 sm:left-8 w-[1px] bg-gradient-to-b from-gray-300 via-gray-400 to-transparent flex flex-col justify-evenly py-24">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute left-0 w-3 sm:w-5 h-[1px] bg-gray-400/80 mt-[-0.5px]" />
          ))}
        </div>
        {/* Right Vertical Trace */}
        <div className="absolute top-0 bottom-0 right-1 sm:right-8 w-[1px] bg-gradient-to-b from-gray-300 via-gray-400 to-transparent flex flex-col justify-evenly py-24">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute right-0 w-3 sm:w-5 h-[1px] bg-gray-400/80 mt-[-0.5px] -translate-x-full" />
          ))}
        </div>
        {/* Top Horizontal Trace */}
        <div className="absolute top-0 left-1 sm:left-8 right-1 sm:right-8 h-[1px] bg-gray-400" />
        {/* Corner junction dots */}
        <div className="absolute -top-[3px] left-1 sm:left-8 w-2 h-2 rounded-full border border-gray-400 bg-[#f4f4f4] -translate-x-1/2" />
        <div className="absolute -top-[3px] right-1 sm:right-8 w-2 h-2 rounded-full border border-gray-400 bg-[#f4f4f4] translate-x-1/2" />
      </div>

      {/* The Central Chip Body */}
      <div className="relative z-10 w-full h-full pt-6 pb-6 px-4 sm:px-14 pointer-events-auto">
        {children}
      </div>
    </div>
  );
};

const ShowcaseCardContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-full h-64 sm:h-80 md:h-[420px] lg:aspect-[21/9] lg:h-auto bg-gradient-to-br from-[#EAEBEF] to-[#D7DADD] rounded-[40px] flex items-center justify-center overflow-hidden shadow-xl border border-black/5 group">
    {/* Explicit Static Grid Background */}
    <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 49px, #000 49px, #000 50px), repeating-linear-gradient(90deg, transparent, transparent 49px, #000 49px, #000 50px)' }} />
    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
      <h3 className="font-heading text-[12vw] font-black tracking-tighter uppercase leading-none text-black">VORTEK</h3>
    </div>
    {children}
  </div>
);

const FeatureCard = ({ title, positionClass, delay }: { title: string, positionClass: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.8 }}
    transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    className={`absolute z-20 hidden lg:block max-w-[200px] ${positionClass}`}
  >
    <div className={`w-8 h-[1px] bg-black/20 absolute ${positionClass.includes('right') ? '-left-10' : '-right-10'} top-2`} />
    <p className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-1">Exclusive Feature</p>
    <h4 className="font-heading text-sm font-black tracking-widest text-black uppercase leading-tight">{title}</h4>
  </motion.div>
);

export default function App() {
  const { scrollY } = useScroll();
  const [showNavbar, setShowNavbar] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ── Explore Inside state ──
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const handleTabClick = (index: number) => setActiveTab(index);
  const tabContent = [
    {
      title: 'Developer Insights',
      description: 'Deep-dive API references, SDK documentation, and engineering breakdowns. Built for teams pushing the boundary of spatial software.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
      date: '14 Mar 2026',
    },
    {
      title: 'Hardware Specs',
      description: 'Sub-millimeter optics, 8K micro-OLED panels, and a neural-grade haptic engine. Everything engineered to exceed human perceptual limits.',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=800&auto=format&fit=crop',
      date: '02 Feb 2026',
    },
    {
      title: 'Software Ecosystem',
      description: 'A curated marketplace of spatial apps, developer tools, and immersive environments natively optimized for Vortek VR.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
      date: '28 Jan 2026',
    },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < previous) {
      setShowNavbar(true);
    } else if (latest > 50 && latest > previous) {
      setShowNavbar(false);
    }
  });

  return (
    <>
      {/* ── Mobile Full-Screen Overlay (root level for proper z-index stacking) ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-5%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-5%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 250 }}
            className="fixed inset-0 z-[200] bg-white/98 backdrop-blur-2xl text-black flex flex-col lg:hidden overflow-hidden"
          >
            {/* Top Banner with Logo + Close Button */}
            <div className="flex justify-between items-center px-8 py-6">
              <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight text-black">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12L8 4L12 12L8 20L4 12Z" fill="currentColor" />
                  <path d="M12 12L16 4L20 12L16 20L12 12Z" fill="currentColor" />
                </svg>
                Vortek
              </div>
              <button
                className="absolute top-6 right-6 p-2 z-[210] cursor-pointer text-black hover:opacity-50 transition-opacity bg-black/5 rounded-full"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close mobile menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Centered Navigation Links */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <motion.nav
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
                }}
                className="flex flex-col items-center justify-center h-full gap-10"
              >
                {['Home', 'About', 'Features', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 120 } }
                    }}
                    className="text-3xl md:text-4xl font-bold tracking-tight text-black hover:opacity-50 transition-opacity duration-200 leading-none font-display uppercase"
                  >
                    {item}
                  </motion.a>
                ))}
              </motion.nav>
            </div>

            {/* Bottom Social Links */}
            <div className="flex items-center justify-center gap-6 pb-12">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-black/5 border border-black/10 flex items-center justify-center text-black hover:bg-black/10 hover:scale-105 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="bg-[#f0f0f0] font-sans text-black selection:bg-black selection:text-white relative min-h-screen overflow-x-hidden">
        {/* Global Blueprint Grid / Carbon Fiber */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.08] z-0" style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* ── Floating Navbar ── */}
        <div
          className="fixed top-6 left-0 right-0 flex justify-center transition-transform duration-300"
          style={{ zIndex: 100, transform: showNavbar ? 'translateY(0)' : 'translateY(-120%)' }}
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center"
          >
          <header className="w-[90%] max-w-4xl bg-[#141414]/80 backdrop-blur-md rounded-full px-6 md:px-8 py-3.5 flex items-center justify-between md:justify-start gap-6 border border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight text-white shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 12L8 4L12 12L8 20L4 12Z" fill="currentColor" />
                <path d="M12 12L16 4L20 12L16 20L12 12Z" fill="currentColor" />
              </svg>
              Vortek
            </div>
            <nav className="hidden md:flex flex-1 items-center justify-center gap-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <a href="#home" className="text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200">Home</a>
              <a href="#about" className="text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200">About</a>
              <a href="#features" className="text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200">Features</a>
              <a href="#contact" className="text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200">Contact</a>
            </nav>
            <button className="cursor-pointer shrink-0 hidden md:flex items-center gap-2 px-5 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-gray-200 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Get started <ArrowRight className="w-4 h-4" />
            </button>
            <button className="md:hidden text-white flex-shrink-0 cursor-pointer" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
          </header>
          </motion.div>

        </div>

        {/* ── Hero Section ── */}
        <ChipWrapper id="home" className="!mt-4 pt-4" isFirst={true}>
          {/* Boot-up grid fade */}
          <motion.div
            className="w-full bg-[#ffffff] rounded-[40px] md:rounded-[60px] pt-8 pb-6 md:pt-12 md:pb-8 lg:pt-16 lg:pb-12 px-4 sm:px-8 md:px-16 lg:px-24 border border-black/5 shadow-xl flex flex-col items-center gap-4 relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Subtle Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

            {/* ── Columns Wrapper ── */}
            <div className="flex flex-col lg:flex-row items-center gap-12 w-full">

            {/* ── HUD Side-Nav Indicator ── */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 z-10 pointer-events-none">
              <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-gray-300" />
              <span
                className="text-[9px] text-gray-400 tracking-[0.25em] font-mono uppercase"
                style={{ writingMode: 'vertical-rl', letterSpacing: '0.25em' }}
              >[ 01 / 05 ]</span>
              <div className="w-[1px] h-12 bg-gradient-to-b from-gray-300 to-transparent" />
            </div>

            {/* ── Left Column ── */}
            <div className="w-full lg:w-1/2 relative z-10">

              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-[10px] sm:text-xs font-bold tracking-[0.4em] text-gray-400 uppercase mb-4 sm:mb-8"
              >
                Futuristic VR
              </motion.p>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading text-[3.2rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6rem] leading-[0.9] font-black tracking-[-0.04em] mb-8 text-black"
              >
                NEW <br />
                <span className="relative inline-block">
                  FUTURE
                  <svg className="absolute -top-1 sm:-top-2 left-0 w-full h-4 sm:h-8 pointer-events-none overflow-visible" viewBox="0 0 300 40" fill="none">
                    <path d="M5 35 C 50 5, 250 5, 295 35" stroke="black" strokeWidth="1.5" strokeLinecap="round" className="opacity-90" />
                  </svg>
                </span> <br />
                DIMENSION
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="max-w-md text-gray-500 font-medium leading-relaxed text-sm mb-8"
              >
                Experience the next evolution of spatial computing. Immerse yourself in ultra-low latency environments built for the ultimate neural-linked reality.
              </motion.p>
            </div>

            {/* ── Right Column: Headset + HUD Crosshairs ── */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative items-center">
              <div className="relative w-full max-w-2xl lg:max-w-3xl xl:max-w-[900px] 2xl:max-w-[1000px] overflow-visible flex justify-center">

                {/* HUD Crosshair — Top Left */}
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="absolute top-[12%] left-[4%] z-20 pointer-events-none hidden lg:block"
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="w-3 h-px bg-gray-400/60 inline-block" />
                    <span className="font-mono text-[8px] text-gray-400/70">+</span>
                    <span className="w-3 h-px bg-gray-400/60 inline-block" />
                  </div>
                  <p className="font-mono text-[8px] text-gray-400/60 tracking-wider">X: 24.09</p>
                  <p className="font-mono text-[8px] text-gray-400/60 tracking-wider">Y: 11.88</p>
                </motion.div>

                {/* HUD Crosshair — Bottom Right */}
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  className="absolute bottom-[14%] right-[6%] z-20 pointer-events-none text-right hidden lg:block"
                >
                  <p className="font-mono text-[8px] text-gray-400/60 tracking-wider">X: 84.31</p>
                  <p className="font-mono text-[8px] text-gray-400/60 tracking-wider">Y: 87.44</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="w-3 h-px bg-gray-400/60 inline-block" />
                    <span className="font-mono text-[8px] text-gray-400/70">+</span>
                    <span className="w-3 h-px bg-gray-400/60 inline-block" />
                  </div>
                </motion.div>

                {/* VR Headset — cinematic entrance */}
                <motion.img
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1.35, filter: 'blur(0px)' }}
                  whileHover={{ scale: 1.45, rotate: 2 }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                  src="/headset2.png"
                  alt="Vortek VR Headset"
                  className="w-[110%] sm:w-[115%] md:w-[120%] lg:w-[125%] max-w-none h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] cursor-pointer translate-x-4 lg:translate-x-10"
                />
              </div>
            </div>

            {/* Close Columns Wrapper */}
            </div>

            {/* ── Stats Row (Full-width Footer) ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-row items-center justify-between w-full mt-0 flex-wrap gap-y-6"
            >
              {/* Stats Group — Match Image 2-column style */}
              <div className="flex flex-row items-center gap-10">
                <div className="flex items-center gap-10">
                  <div className="min-w-[80px]">
                    <p className="font-heading font-black text-3xl mb-1 text-black">75%</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest border-t border-gray-100 mt-2 pt-2">Growth</p>
                  </div>
                  <div className="w-px h-12 bg-gray-100" />
                  <div className="min-w-[80px]">
                    <p className="font-heading font-black text-3xl mb-1 text-black">99%</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest border-t border-gray-100 mt-2 pt-2">Reality</p>
                  </div>
                  <div className="w-px h-12 bg-gray-100" />
                  <div className="min-w-[80px]">
                    <p className="font-heading font-black text-3xl mb-1 text-black">0.2ms</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest border-t border-gray-100 mt-2 pt-2">Latency</p>
                  </div>
                </div>
              </div>

              {/* Social Proof — anchored under headset area */}
              <div className="flex items-center gap-3 ml-auto">
                <div className="flex items-center">
                  {[
                    'https://i.pravatar.cc/150?u=1',
                    'https://i.pravatar.cc/150?u=2',
                    'https://i.pravatar.cc/150?u=3',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="User avatar"
                      className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm"
                      style={{ marginLeft: i === 0 ? 0 : '-10px', zIndex: 3 - i }}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 font-medium">Trusted by <strong className="text-gray-700">20,000+</strong> Early Adopters</span>
              </div>
            </motion.div>
          </motion.div>
        </ChipWrapper>

        {/* ── Showcase Grid (Schematic View) ── */}
        <ChipWrapper id="showcase">
          <div className="w-full mb-6 text-center pt-0 flex flex-col items-center">
            {/* Blinking Neon Status Indicator Banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-[linear-gradient(135deg,#f9f9f9_0%,#e9e9e9_100%)] border border-gray-200 px-4 py-1.5 rounded-full mb-8 shadow-sm"
            >
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.6)]"
                />
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-600 uppercase">EXCLUSIVE FEATURE: ZERO-GRAVITY ERGONOMICS</span>
            </motion.div>

            <h2 className="font-heading text-4xl md:text-5xl font-black tracking-[0.2em] uppercase bg-clip-text text-transparent bg-[linear-gradient(135deg,#a0a0a0_0%,#1a1a1a_100%)] text-center">
              THE APEX OF IMMERSIVE ENGINEERING
            </h2>
          </div>

          <div className="w-full">
            <ShowcaseCardContainer>
              <motion.img
                initial={{ opacity: 0, filter: 'blur(30px)', scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.3 }}
                loading="eager"
                decoding="async"
                src="/headset2.png"
                alt="Vortek VR Headset Component"
                className="w-full max-w-[85%] h-auto object-contain mx-auto z-10 relative drop-shadow-2xl"
              />
              <FeatureCard title="ZERO-GRAVITY ERGONOMICS" positionClass="top-[20%] left-[8%]" delay={0.6} />
              <FeatureCard title="BIO-METRIC SENSORS" positionClass="bottom-[25%] left-[8%]" delay={0.8} />
              <FeatureCard title="HAPTIC FEEDBACK" positionClass="top-[20%] right-[8%] text-right" delay={0.7} />
              <FeatureCard title="PRIVACY-FIRST ARCHITECTURE" positionClass="bottom-[25%] right-[8%] text-right" delay={0.9} />
            </ShowcaseCardContainer>

            {/* Mobile Overlay Feature List */}
            <div className="lg:hidden mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group">
                <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-1">Exclusive Feature</p>
                <h4 className="font-heading text-base font-black tracking-widest text-black uppercase leading-tight relative z-10">ZERO-GRAVITY ERGONOMICS</h4>
                <Hexagon className="absolute right-[-10%] bottom-[-20%] w-24 h-24 text-gray-50 group-hover:scale-110 transition-transform pointer-events-none" />
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group">
                <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-1">Exclusive Feature</p>
                <h4 className="font-heading text-base font-black tracking-widest text-black uppercase leading-tight relative z-10">BIO-METRIC SENSORS</h4>
                <Globe className="absolute right-[-10%] bottom-[-20%] w-24 h-24 text-gray-50 group-hover:scale-110 transition-transform pointer-events-none" />
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group">
                <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-1">Exclusive Feature</p>
                <h4 className="font-heading text-base font-black tracking-widest text-black uppercase leading-tight relative z-10">HAPTIC FEEDBACK</h4>
                <Cpu className="absolute right-[-10%] bottom-[-20%] w-24 h-24 text-gray-50 group-hover:scale-110 transition-transform pointer-events-none" />
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group">
                <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-1">Exclusive Feature</p>
                <h4 className="font-heading text-base font-black tracking-widest text-black uppercase leading-tight relative z-10">PRIVACY ARCHITECTURE</h4>
                <Hexagon className="absolute right-[-10%] bottom-[-20%] w-24 h-24 text-gray-50 group-hover:scale-110 transition-transform pointer-events-none" />
              </div>
            </div>
          </div>
        </ChipWrapper>

        {/* ── Testimonials / Description Section ── */}
        <ChipWrapper>
          <div className="bg-[#050505] border border-white/10 text-white p-10 md:p-16 lg:p-24 rounded-[40px] shadow-[0_0_80px_10px_rgba(200,225,255,0.06),inset_0_0_30px_rgba(255,255,255,0.05)] flex flex-col items-center text-center relative overflow-hidden w-full group">
            <div className="absolute inset-0 shadow-[inset_0_0_2px_1px_rgba(255,255,255,0.2)] rounded-[40px] pointer-events-none" />
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }} />

            <h5 className="font-display font-bold tracking-widest text-lg md:text-xl uppercase mb-12 relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-white via-[#A3A3A3] to-gray-500 text-center mx-auto">OUR CUSTOMER TESTIMONIALS</h5>

            <div className="max-w-4xl relative z-10">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                }}
                className="font-display text-2xl md:text-3xl lg:text-4xl leading-snug mb-16 text-gray-200"
              >
                {/* Staggered Word Animation */}
                {"“This structural breakdown perfectly captures our understanding of spatial computing hardware. The seamless integration of biometric sensors is absolutely unparalleled.”".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 15 },
                      visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 100 } }
                    }}
                    className="inline-block mr-[0.25em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-12 border-t border-white/10 pt-12 w-full relative z-10">
                <div className="text-center">
                  <p className="font-heading text-4xl md:text-5xl font-black text-white mb-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] tracking-tighter"><AnimatedCounter from={0} to={98} suffix="%" /></p>
                  <p className="text-[10px] tracking-[0.3em] font-bold text-gray-400 uppercase">Performance</p>
                </div>
                <div className="hidden md:block w-px h-12 bg-white/10" />
                <div className="text-center">
                  <p className="font-heading text-4xl md:text-5xl font-black text-white mb-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] tracking-tighter"><AnimatedCounter from={0} to={4.3} decimals={1} suffix="x" /></p>
                  <p className="text-[10px] tracking-[0.3em] font-bold text-gray-400 uppercase">Range</p>
                </div>
                <div className="hidden md:block w-px h-12 bg-white/10" />
                <div className="text-center">
                  <p className="font-heading text-4xl md:text-5xl font-black text-white mb-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] tracking-tighter"><AnimatedCounter from={0} to={230} prefix="+" /></p>
                  <p className="text-[10px] tracking-[0.3em] font-bold text-gray-400 uppercase">Immersive</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-12 opacity-60">
                <img src="https://i.pravatar.cc/150?img=11" alt="Placeholder User" className="w-12 h-12 rounded-full border border-white/20 object-cover grayscale" />
                <div className="text-left">
                  <p className="font-bold text-sm text-white">Alex Mercer</p>
                  <p className="text-[10px] tracking-wider text-gray-400 uppercase">Lead Engineer, Spatial Tech</p>
                </div>
              </div>

            </div>
          </div>
        </ChipWrapper>

        {/* ── About Section ── */}
        <ChipWrapper id="about">
          <div className="bg-[#050505] p-10 md:p-16 lg:p-24 relative overflow-hidden shadow-2xl rounded-[40px] border border-white/5 w-full">
            {/* Subtle White Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0" style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
              {/* Left Side: Manifesto */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase text-white mb-8 leading-[1.1]">
                    The Architects <br /> <span className="text-gray-500">Of Reality</span>
                  </h2>
                  <p className="font-sans text-gray-400 text-lg leading-relaxed mb-8">
                    We are engineering the impossible. By harnessing the bleeding edge of <strong className="text-white font-medium">spatial computing</strong> and <strong className="text-white font-medium">human augmentation</strong>, we blur the lines between the physical and digital worlds. Vortek is not just building hardware; we are constructing the next dimension of human experience.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-[1px] w-12 bg-white/20"></div>
                    <span className="font-sans text-xs font-bold tracking-[0.2em] text-white uppercase">Vortek Manifesto</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Side: 2x2 Core Values Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="bg-white/5 border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition-colors duration-300"
                >
                  <Hexagon className="w-8 h-8 text-white mb-6" strokeWidth={1.5} />
                  <h3 className="font-heading text-white font-bold text-lg mb-2">Precision Engineering</h3>
                  <p className="font-sans text-gray-500 text-sm leading-relaxed">Sub-millimeter accuracy in every hardware component.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="bg-white/5 border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition-colors duration-300"
                >
                  <Eye className="w-8 h-8 text-white mb-6" strokeWidth={1.5} />
                  <h3 className="font-heading text-white font-bold text-lg mb-2">Neural Fidelity</h3>
                  <p className="font-sans text-gray-500 text-sm leading-relaxed">Flawless visual and haptic feedback loops.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                  className="bg-white/5 border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition-colors duration-300"
                >
                  <Box className="w-8 h-8 text-white mb-6" strokeWidth={1.5} />
                  <h3 className="font-heading text-white font-bold text-lg mb-2">Spatial Computing</h3>
                  <p className="font-sans text-gray-500 text-sm leading-relaxed">Seamless integration of digital objects into physical space.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                  className="bg-white/5 border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition-colors duration-300"
                >
                  <Cpu className="w-8 h-8 text-white mb-6" strokeWidth={1.5} />
                  <h3 className="font-heading text-white font-bold text-lg mb-2">Human Augmentation</h3>
                  <p className="font-sans text-gray-500 text-sm leading-relaxed">Expanding cognitive and physical capabilities.</p>
                </motion.div>
              </div>
            </div>
          </div>
        </ChipWrapper>


        {/* ── Features Section ── */}
        <ChipWrapper id="features">
          <div className="bg-[#0a0a0a] text-white rounded-[40px] overflow-hidden relative w-full shadow-2xl p-10 md:p-16 lg:p-24">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_100%)] z-10" />
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            </div>

            {/* Animated Scanning Line (HUD) */}
            <motion.div
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-30 pointer-events-none"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />

            {/* Vertical Sidebar Tags */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden lg:flex flex-col items-center gap-1 opacity-20">
              <div className="w-px h-16 bg-white/30" />
              <span className="font-mono text-[9px] text-white tracking-widest uppercase" style={{ writingMode: 'vertical-rl' }}>SYSTEM_REV_4.02</span>
              <div className="w-px h-16 bg-white/30" />
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden lg:flex flex-col items-center gap-1 opacity-20">
              <div className="w-px h-16 bg-white/30" />
              <span className="font-mono text-[9px] text-white tracking-widest uppercase" style={{ writingMode: 'vertical-rl' }}>ENCRYPTED_NEURAL_LINK</span>
              <div className="w-px h-16 bg-white/30" />
            </div>

            {/* Background Coordinate Crosshairs */}
            <div className="absolute top-8 left-12 font-mono text-[9px] text-white/15 pointer-events-none z-10 hidden md:block">
              <div className="flex items-center gap-1"><span className="w-3 h-px bg-white/20 inline-block" /><span>+</span><span className="w-3 h-px bg-white/20 inline-block" /></div>
              <span>X: 42.09 | Y: 11.02</span>
            </div>
            <div className="absolute top-8 right-12 font-mono text-[9px] text-white/15 pointer-events-none z-10 hidden md:block text-right">
              <div className="flex items-center justify-end gap-1"><span className="w-3 h-px bg-white/20 inline-block" /><span>+</span><span className="w-3 h-px bg-white/20 inline-block" /></div>
              <span>X: 84.31 | Y: 11.02</span>
            </div>
            <div className="absolute bottom-16 left-12 font-mono text-[9px] text-white/15 pointer-events-none z-10 hidden md:block">
              <span>X: 42.09 | Y: 87.44</span>
              <div className="flex items-center gap-1"><span className="w-3 h-px bg-white/20 inline-block" /><span>+</span><span className="w-3 h-px bg-white/20 inline-block" /></div>
            </div>
            <div className="absolute bottom-16 right-12 font-mono text-[9px] text-white/15 pointer-events-none z-10 hidden md:block text-right">
              <span>X: 84.31 | Y: 87.44</span>
              <div className="flex items-center justify-end gap-1"><span className="w-3 h-px bg-white/20 inline-block" /><span>+</span><span className="w-3 h-px bg-white/20 inline-block" /></div>
            </div>

            <div className="relative z-20 mt-0">
              {/* Heading */}
              <div className="relative z-20 flex flex-col items-center text-center mb-24 px-4">
                <h2 className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter uppercase leading-[0.9] mb-8 flex flex-wrap justify-center gap-x-4 gap-y-2 relative z-20">
                  {["EXPLORE", "THE", "FUTURE", "OF", "VIRTUAL", "REALITY"].map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 50, rotateX: 90, filter: 'blur(10px)' }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: i * 0.1, type: "spring", bounce: 0.4 }}
                      className="bg-gradient-to-b from-white via-gray-300 to-gray-600 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </h2>

                {/* Technical Schematic Lines */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-40 border-y border-white/10 pointer-events-none flex justify-between items-center px-8 z-10">
                  <div className="w-2 h-2 bg-white/30" />
                  <div className="w-px h-full bg-white/10" />
                  <div className="w-2 h-2 bg-white/30" />
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="font-sans text-white/40 text-sm max-w-xl leading-relaxed font-mono uppercase tracking-widest relative z-20"
                >
                  // System Override Initiated. Redefining immersive parameters. Discover the endless possibilities of neural-linked virtual technology.
                </motion.p>
              </div>

              {/* Bento Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
                {[
                  { icon: <ScanLine className="w-6 h-6 text-white" />, title: "Neural\nFidelity", desc: "> Zero-latency environmental mapping. Engage all sensory inputs with 99.9% accuracy.", delay: 0.2, status: "ACTIVE", uptime: "99.9%", latency: "1.2ms", progress: 99 },
                  { icon: <Network className="w-6 h-6 text-white" />, title: "Symbiotic\nIntegration", desc: "> Seamless bio-digital interface. Hardware adapts to your physiological baseline.", delay: 0.3, status: "SYNCED", uptime: "98.7%", latency: "0.8ms", progress: 87 },
                  { icon: <Fingerprint className="w-6 h-6 text-white" />, title: "Quantum\nProcessing", desc: "> Unprecedented computational density. Designed for extreme synthetic workloads.", delay: 0.4, status: "CALIBRATING", uptime: "97.4%", latency: "0.3ms", progress: 74 },
                ].map(({ icon, title, desc, delay, status, uptime, latency, progress }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay }}
                    className="group relative bg-[#050505]/80 border border-white/10 p-10 hover:border-white/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}
                  >
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/30" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white/30" />
                    <div className="w-14 h-14 bg-white/5 flex items-center justify-center mb-8 border border-white/20 group-hover:bg-white/10 group-hover:border-white/40 transition-colors duration-500">
                      {icon}
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-4 tracking-wider text-white uppercase whitespace-pre-line">{title}</h3>
                    <p className="font-sans text-gray-400 text-xs leading-relaxed font-mono mb-8">{desc}</p>

                    {/* Status Bar */}
                    <div className="border-t border-white/10 pt-6 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/40">
                        <span>[ STATUS: <span className="text-white/70">{status}</span> ]</span>
                        <span>[ LATENCY: <span className="text-white/70">{latency}</span> ]</span>
                      </div>
                      <div className="w-full h-px bg-white/10 relative overflow-hidden">
                        <motion.div
                          className="absolute left-0 top-0 h-full bg-white/40"
                          initial={{ width: '0%' }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/30">
                        <span>UPTIME: {uptime}</span>
                        <span>{progress}% OPERATIONAL</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Micro-Text Footer */}
              <div className="mt-10 flex items-center justify-center gap-4 opacity-20">
                <div className="w-12 h-px bg-white/40" />
                <p className="font-mono text-[10px] text-white uppercase tracking-widest text-center">
                  // ALL NEURAL PARAMETERS ARE SUBJECT TO BIOMETRIC CALIBRATION. VORTEK CORP © 2026
                </p>
                <div className="w-12 h-px bg-white/40" />
              </div>
            </div>
          </div>

        </ChipWrapper>

        {/* Replaced Testimonials Section */}

        {/* ── Explore Inside Section ── */}
        <ChipWrapper>
          <section ref={sectionRef} className="w-full px-4 sm:px-0">
            <div className="bg-zinc-950 w-full p-6 sm:p-10 md:p-16 lg:p-24 relative overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)] rounded-[40px] border border-white/10 flex flex-col">

              {/* Subtle Grid Background */}
              <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

              {/* Radial Glow */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden rounded-[40px]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/5 rounded-full blur-[120px]" />
                <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px]" />
              </div>

              {/* Content */}
              <div className="relative z-10 w-full">
                <div className="flex flex-col md:flex-row gap-10 lg:gap-14 items-start md:items-center">

                  {/* Left Column — Tabs */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="w-full md:w-1/4 shrink-0 flex flex-col"
                  >
                    <h2 className="font-display text-2xl md:text-3xl font-black tracking-tighter uppercase mb-10 bg-gradient-to-b from-white via-gray-300 to-gray-500 text-transparent bg-clip-text">
                      EXPLORE INSIDE THE<br />VORTEK VR
                    </h2>
                    <div className="flex flex-col gap-3">
                      {['Developer Insights', 'Hardware Specs', 'Software Ecosystem'].map((tab, index) => (
                        <button
                          key={index}
                          onClick={() => handleTabClick(index)}
                          className={`text-left text-xs font-bold uppercase tracking-widest pl-4 py-2.5 transition-all duration-300 border-l-2 rounded-r-sm ${
                            activeTab === index
                              ? 'text-cyan-400 border-cyan-400 bg-cyan-900/20'
                              : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-gray-700'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Right Side — Dynamic Content */}
                  <div className="w-full md:flex-1 relative" style={{ minHeight: 'clamp(300px, 50vw, 380px)' }}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ scale: 0.97, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        className="absolute inset-0 flex flex-col gap-6 md:flex-row lg:gap-10 items-stretch"
                      >
                        {/* Image */}
                        <div className="w-full md:w-2/3 rounded-2xl overflow-hidden bg-gray-900 relative border border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)]" style={{ minHeight: '240px' }}>
                          <img
                            src={tabContent[activeTab].image}
                            alt={tabContent[activeTab].title}
                            className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        </div>

                        {/* Data Readout */}
                        <div className="w-full md:w-1/3 flex flex-col justify-between py-2 gap-8 md:gap-0">
                          <div>
                            <p className="text-[10px] font-mono text-cyan-500/70 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
                              // MODULE_{String(activeTab + 1).padStart(2, '0')}
                            </p>
                            <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight leading-tight">
                              {tabContent[activeTab].title}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                              {tabContent[activeTab].description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6">
                            <a href="#" className="text-xs font-bold text-cyan-400 flex items-center gap-2 hover:text-cyan-300 transition-colors group uppercase tracking-wider">
                              Access Data <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">{tabContent[activeTab].date}</span>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                </div>
              </div>

            </div>
          </section>
        </ChipWrapper>

        {/* ── CTA Section ── */}
        <ChipWrapper>
          {/* Ambient glow sits outside the card, behind it */}
          <div className="relative w-full">
          <div className="absolute inset-0 rounded-[40px] bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.05)_0%,transparent_70%)] pointer-events-none z-0" />
          <div className="bg-[#050505] relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_80px_rgba(255,255,255,0.03)] rounded-[40px] border border-white/10 min-h-[400px] md:min-h-[500px] flex items-center justify-center w-full z-10 p-6 sm:p-10 md:p-16 lg:p-24">

            {/* Living Neural Grid Background */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden rounded-[40px]">
              {/* Grid base — dark grey lines */}
              <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              {/* Traveling silver data pulses — sparse and elegant */}
              {[
                { top: '8%',  left: '4%',  delay: 0   }, { top: '28%', left: '14%', delay: 2.1 },
                { top: '58%', left: '7%',  delay: 4.4 }, { top: '78%', left: '22%', delay: 1.3 },
                { top: '14%', left: '38%', delay: 3.1 }, { top: '48%', left: '44%', delay: 0.5 },
                { top: '68%', left: '38%', delay: 5.8 }, { top: '22%', left: '62%', delay: 2.9 },
                { top: '54%', left: '66%', delay: 1.2 }, { top: '84%', left: '56%', delay: 4.5 },
                { top: '12%', left: '76%', delay: 3.6 }, { top: '42%', left: '82%', delay: 1.2 },
                { top: '72%', left: '90%', delay: 0.4 }, { top: '88%', left: '74%', delay: 5.7 },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-[40px] h-[40px] rounded-sm blur-xl"
                  style={{
                    top: pos.top, left: pos.left,
                    background: 'radial-gradient(circle, rgba(0,255,255,0.2) 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
                  }}
                  animate={{ opacity: [0, 0.4, 0], scale: [0.9, 1, 0.9] }}
                  transition={{ duration: 4, repeat: Infinity, delay: pos.delay, ease: 'easeInOut' }}
                />
              ))}
              {/* Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] opacity-70" />
              {/* HUD crosshair lines — silver */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="absolute left-1/2 top-0 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              {/* Targeting circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full flex items-center justify-center opacity-40 pointer-events-none">
                <div className="w-full h-px bg-white/5 absolute" />
                <div className="h-full w-px bg-white/5 absolute" />
                <div className="w-[350px] h-[350px] border border-white/5 rounded-full absolute" />
                <div className="w-2 h-2 bg-white/30 rounded-full absolute" />
              </div>
            </div>

            {/* Corner HUD Modules — silver palette */}
            <div className="absolute inset-4 md:inset-8 pointer-events-none z-10 flex flex-col justify-between">
              {/* Top Row */}
              <div className="flex justify-between items-start">
                {/* Top Left: Neural Sync Waveform */}
                <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg flex flex-col gap-2 relative before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-t before:border-l before:border-cyan-400/40 before:rounded-tl-lg after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-b after:border-r after:border-cyan-400/40 after:rounded-br-lg">
                  <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Active Neural Sync</span>
                  <div className="flex items-end gap-1 h-4">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ['20%', '100%', '20%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
                        className="w-1 bg-white/50 rounded-t-sm"
                      />
                    ))}
                  </div>
                </div>
                {/* Top Right: System Status */}
                <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg flex items-center gap-2 relative before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-t before:border-l before:border-cyan-400/40 before:rounded-tl-lg after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-b after:border-r after:border-cyan-400/40 after:rounded-br-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider">System Status: 100% Operational</span>
                </div>
              </div>
              {/* Bottom Row */}
              <div className="flex justify-between items-end">
                <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg relative before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-t before:border-l before:border-cyan-400/40 before:rounded-tl-lg after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-b after:border-r after:border-cyan-400/40 after:rounded-br-lg">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider block mb-1">Frame Rate</span>
                  <span className="font-heading text-xs font-bold text-white/70 tracking-widest">120FPS STABLE</span>
                </div>
                <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg text-right relative before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-t before:border-l before:border-cyan-400/40 before:rounded-tl-lg after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-b after:border-r after:border-cyan-400/40 after:rounded-br-lg">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider block mb-1">Latency</span>
                  <span className="font-heading text-xs font-bold text-white/70 tracking-widest">ZERO LATENCY MODE</span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="relative z-20 flex flex-col items-center text-center max-w-4xl w-full p-4 sm:p-8 md:p-16 gap-10 md:gap-0">
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-heading text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter uppercase leading-[0.9] mb-12 bg-gradient-to-b from-white via-gray-300 to-gray-600 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              >
                READY TO STEP INTO YOUR<br />DIGITAL FUTURE?
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pointer-events-auto w-full sm:w-auto"
              >
                {/* Get Started — sleek white with whisper of neon soul */}
                <button className="cursor-pointer w-full sm:w-auto px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-widest rounded-sm transition-all duration-500 hover:bg-gray-100 shadow-[0_0_20px_rgba(255,255,255,0.1),0_0_40px_rgba(0,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.15),0_0_50px_rgba(0,255,255,0.2)] flex items-center justify-center gap-2">
                  Get started <ArrowRight className="w-4 h-4" />
                </button>
                {/* Watch Demo — silver outline */}
                <button className="cursor-pointer w-full sm:w-auto px-8 py-4 bg-transparent text-white font-bold text-sm uppercase tracking-widest border border-white/20 rounded-sm transition-all duration-500 hover:border-white/50 hover:bg-white/5 shadow-[inset_0_0_10px_rgba(255,255,255,0.03)] hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.07)] flex items-center justify-center gap-2">
                  Watch a Demo <Play className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </div>
          </div>
        </ChipWrapper>



        {/* ── Contact Section ── */}
        <ChipWrapper id="contact">
          <div className="bg-zinc-950 p-10 md:p-16 lg:p-24 overflow-hidden shadow-2xl rounded-[40px] text-white w-full relative">
            {/* Dark Blueprint Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            
            {/* Neon Aura Radial Gradient */}
            <div className="absolute inset-0 z-0 radial-glow pointer-events-none" style={{ background: 'radial-gradient(circle at 100% 0%, rgba(20,240,240,0.15) 0%, rgba(0,0,0,0) 70%)' }} />

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10"
            >
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-display text-4xl md:text-5xl font-bold tracking-tight uppercase mb-8 bg-gradient-to-b from-white via-gray-300 to-gray-600 text-transparent bg-clip-text"
                >
                  Let's Build <br />The Future
                </motion.h2>
                <div className="flex flex-col gap-6 mt-12">
                  {[
                    { Icon: Mail, label: 'Email', value: 'hello@vortek.vr' },
                    { Icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
                    { Icon: MapPin, label: 'Studio', value: '100 Spatial Way, SF' },
                  ].map(({ Icon, label, value }, i) => (
                    <motion.div 
                      key={label} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20"><Icon className="w-5 h-5" /></div>
                      <div><p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p><p className="font-medium">{value}</p></div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-white/5 p-8 rounded-[40px] border border-white/10"
              >
                <form className="flex flex-col gap-6">
                  <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
                    <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors" />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
                    <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-white/10 pb-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors" />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }}>
                    <textarea placeholder="Message" rows={4} className="w-full bg-transparent border-b border-white/10 pb-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors resize-none" />
                  </motion.div>
                  <motion.button 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    type="button" 
                    className="bg-white text-black px-8 py-4 rounded-full text-sm font-bold mt-4 hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </ChipWrapper>
        {/* ── Terminal Chip (Footer) ── */}
        <ChipWrapper className="mb-12">
          <motion.footer 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative bg-zinc-950 text-white w-full py-20 rounded-[40px] overflow-hidden border-t border-cyan-500/50 shadow-[0_-20px_50px_rgba(0,0,0,0.8)]"
          >
            {/* Dark Blueprint Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            
            <div className="w-full px-6 sm:px-8 md:px-12 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-16 mb-16 items-start">
                <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6 col-span-2 md:col-span-1">
                  <div className="flex items-center gap-2 font-display font-bold text-2xl tracking-tight">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12L8 4L12 12L8 20L4 12Z" fill="currentColor" />
                      <path d="M12 12L16 4L20 12L16 20L12 12Z" fill="currentColor" />
                    </svg>
                    Vortek
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[220px]">The next frontier of human perception. Step beyond the physical — into a world more real than reality.</p>
                  <p className="text-gray-600 text-xs tracking-widest uppercase font-bold">Est. 2026 · San Francisco</p>
                </div>
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Product</p>
                  <div className="flex flex-col gap-4">
                    <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors">Features</a>
                    <a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Showcase</a>
                    <a href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Pricing</a>
                    <a href="#about" className="text-sm text-gray-300 hover:text-white transition-colors">About</a>
                  </div>
                </div>
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Connect</p>
                  <div className="flex flex-col gap-4">
                    {[{ Icon: Twitter, label: 'Twitter' }, { Icon: Linkedin, label: 'LinkedIn' }, { Icon: Instagram, label: 'Instagram' }].map(({ Icon, label }) => (
                      <a key={label} href="#" className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors"><Icon className="w-4 h-4" /></div>
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Vortek VR. All rights reserved.</p>
                <div className="flex items-center gap-6">
                  <a href="#" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">Privacy Policy</a>
                  <a href="#" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">Terms of Service</a>
                </div>
              </div>
            </div>
          </motion.footer>
        </ChipWrapper>

      </div>
    </>
  );
}
