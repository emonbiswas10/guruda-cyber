import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, Scan, X} from 'lucide-react';
import {CyberHeadCanvas} from './components/CyberHeadCanvas';
import {ContactModal, ManifestoModal, ProjectModal} from './components/Modals';
import {PrincipleIcon} from './components/PrincipleIcons';
import {WorldNodeMap} from './components/WorldNodeMap';
import {PRINCIPLES, PROJECTS, ProjectItem} from './data/studioData';

function formatUtcTime(date: Date): string {
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export default function App() {
  const [utcTime, setUtcTime] = useState<string>(() => formatUtcTime(new Date()));
  const [cpuUsage, setCpuUsage] = useState<number>(73);
  const [uptimeSeconds, setUptimeSeconds] = useState<number>(7 * 86400 + 14 * 3600 + 22 * 60 + 18);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactRefProject, setContactRefProject] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [emailInput, setEmailInput] = useState('');
  const [subscribeState, setSubscribeState] = useState<'idle' | 'error' | 'success'>('idle');
  const [subscribedAddress, setSubscribedAddress] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // Live UTC clock & subtle telemetry tick
  useEffect(() => {
    const timer = window.setInterval(() => {
      setUtcTime(formatUtcTime(new Date()));
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);

    const cpuTimer = window.setInterval(() => {
      setCpuUsage((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return Math.min(78, Math.max(68, next));
      });
    }, 2800);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(cpuTimer);
    };
  }, []);

  const formatUptime = (totalSec: number) => {
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    return `${days}D ${String(hours).padStart(2, '0')}H ${String(mins).padStart(2, '0')}M`;
  };

  const openContact = (refProject?: string) => {
    setContactRefProject(refProject);
    setContactOpen(true);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubscribeState('error');
      return;
    }
    setSubscribedAddress(cleaned.toUpperCase());
    setSubscribeState('success');
    setEmailInput('');
  };

  const navItems = [
    {label: 'WORK', href: '#work'},
    {label: 'SERVICES', href: '#principles'},
    {label: 'ABOUT', href: '#resistance'},
    {label: 'LABS', href: '#status'},
    {label: 'CONTACT', href: '#signal'},
  ];

  // Segmented bar helper (24 discrete segments matching reference)
  const renderSegmentedBar = (filledCount: number, totalCount = 24) => (
    <div className="flex items-center gap-[2px] flex-1 mx-3" aria-hidden="true">
      {Array.from({length: totalCount}).map((_, i) => (
        <span
          key={i}
          className={`h-2.5 flex-1 transition-colors duration-200 ${
            i < filledCount ? 'bg-[#DFFF00]' : 'bg-[#222222]'
          }`}
        />
      ))}
    </div>
  );

  const cpuSegments = Math.round((cpuUsage / 100) * 24);
  const memSegments = Math.round((8.6 / 16) * 24);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xs border-b border-[#222222]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand Badge */}
          <a
            href="#top"
            className="inline-flex items-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-3.5 py-2 font-display font-bold text-base tracking-wider uppercase whitespace-nowrap shrink-0 hover:bg-white transition-colors duration-150"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
              <rect x="2" y="2" width="5" height="5" />
              <rect x="11" y="2" width="5" height="5" />
              <rect x="6.5" y="9" width="5" height="5" />
              <rect x="11" y="13" width="5" height="5" />
            </svg>
            <span>Emon Biswas</span>
          </a>

          {/* Center: Nav Links separated by '+' */}
          <nav className="hidden lg:flex items-center gap-3 text-xs font-mono-tech tracking-widest text-neutral-300" aria-label="Primary">
            {navItems.map((item, idx) => (
              <React.Fragment key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-[#DFFF00] transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
                >
                  {item.label}
                </a>
                {idx < navItems.length - 1 && (
                  <span className="text-neutral-600 select-none" aria-hidden="true">+</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right: Live SYS_TIME + Primary CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex flex-col items-end text-[10px] font-mono-tech leading-tight border-l border-[#222222] pl-4">
              <span className="text-neutral-500">SYS_TIME</span>
              <span className="text-white font-medium tracking-wider">{utcTime}</span>
              <span className="text-[#DFFF00]/80">UTC+0</span>
            </div>

            <button
              type="button"
              onClick={() => openContact()}
              className="hidden sm:inline-flex items-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-4 py-2.5 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 border border-[#222222] text-white hover:border-[#DFFF00] hover:text-[#DFFF00] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#222222] bg-[#0F0F0F] px-4 py-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-tech text-neutral-400 border-b border-[#222222] pb-2">
              <span>SYS_TIME: {utcTime} UTC+0</span>
              <span className="text-[#DFFF00]">ONLINE</span>
            </div>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-xs font-mono-tech tracking-widest text-neutral-200 hover:text-[#DFFF00] border-b border-[#1A1A1A]"
                >
                  + {item.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openContact();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-4 py-3 text-xs font-mono-tech font-bold uppercase tracking-wider cursor-pointer"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* MAIN CONTAINER */}
      <main id="top" className="flex-1 w-full max-w-[1440px] mx-auto border-x border-[#222222]">
        {/* 2. HERO SECTION */}
        <section className="relative grid grid-cols-1 lg:grid-cols-12 border-b border-[#222222]">
          {/* Intersection '+' Markers */}
          <span aria-hidden="true" className="hidden lg:block absolute top-0 left-12 -translate-x-1/2 -translate-y-1/2 text-neutral-500 text-xs font-mono-tech z-20">+</span>
          <span aria-hidden="true" className="hidden lg:block absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-neutral-500 text-xs font-mono-tech z-20">+</span>

          {/* Left Column: Vertical Margin Rail + Typographic Hero */}
          <div className="lg:col-span-6 flex border-b lg:border-b-0 lg:border-r border-[#222222] hud-grid-bg">
            {/* Vertical Technical Margin Rail */}
            <aside
              aria-hidden="true"
              className="hidden sm:flex w-12 shrink-0 border-r border-[#222222] flex-col items-center justify-between py-6 text-[10px] font-mono-tech text-neutral-500 select-none"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#DFFF00]" />
                <span className="w-px h-6 bg-[#333333]" />
              </div>
              <div className="[writing-mode:vertical-rl] rotate-180 tracking-[0.25em] uppercase flex items-center gap-4">
                <span>2026</span>
                <span className="text-neutral-400">GURUDA CYBER</span>
                <span className="text-[#DFFF00]">| | |</span>
              </div>
              <div className="w-px h-8 bg-[#333333]" />
            </aside>

            {/* Hero Copy & CTAs */}
            <div className="flex-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex items-end gap-4 mb-6">
                <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-bold uppercase leading-[0.92] tracking-tight text-white">
                  GURUDA
                  <br />
                  CYBER
                </h1>
                <span className="font-mono-tech text-lg sm:text-xl text-neutral-400 pb-1.5 shrink-0">
                  /01
                </span>
              </div>

              <p className="font-mono-tech text-sm sm:text-base uppercase tracking-wider text-neutral-200 leading-snug mb-5 max-w-md">
                THE FUTURE ISN&apos;T MINIMAL.
                <br />
                IT&apos;S SYSTEMATIC.
              </p>

              <p className="font-mono-tech text-xs sm:text-[13px] text-[#888888] leading-relaxed max-w-md mb-8">
                Guruda Cyber is raw, digital, and unapologetically functional. A new visual language for the machine age.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 bg-[#DFFF00] text-[#0A0A0A] px-5 py-3.5 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors duration-150 whitespace-nowrap"
                >
                  <span>EXPLORE WORK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setManifestoOpen(true)}
                  className="inline-flex items-center gap-2.5 border border-[#333333] bg-[#0F0F0F] text-white px-5 py-3.5 text-xs font-mono-tech uppercase tracking-wider hover:border-[#DFFF00] hover:text-[#DFFF00] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>VIEW MANIFESTO</span>
                  <Scan className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Wireframe Digital Head Canvas */}
          <div className="lg:col-span-6 relative flex items-stretch">
            <CyberHeadCanvas />
          </div>
        </section>

        {/* 3. SECTION /02 CORE PRINCIPLES */}
        <section id="principles" className="relative border-b border-[#222222] bg-[#0D0D0D]">
          {/* Section Header */}
          <div className="px-6 sm:px-10 py-5 border-b border-[#222222] flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 font-mono-tech text-xs sm:text-sm tracking-widest uppercase">
              <span className="text-neutral-400">/02</span>
              <h2 className="text-white font-medium">CORE PRINCIPLES</h2>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono-tech text-neutral-500">
              <span className="w-24 h-px bg-[#2A2A2A]" />
              <span>ARCHITECTURE_SPEC</span>
            </div>
          </div>

          {/* 5-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#222222]">
            {PRINCIPLES.map((item, idx) => {
              const delayClass = `telemetry-delay-${idx}`;
              return (
                <div
                  key={item.id}
                  className={`group relative p-6 sm:p-7 bg-[#0E0E0E] hover:bg-[#141414] transition-all duration-200 flex flex-col justify-between gap-6 animate-node-blip ${delayClass}`}
                >
                  {/* Intersection '+' marker */}
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute top-3 -left-[5px] text-neutral-500 text-xs font-mono-tech select-none"
                    >
                      +
                    </span>
                  )}

                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 mt-0.5 animate-icon-blip ${delayClass}`}>
                      <PrincipleIcon type={item.iconType} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#DFFF00] transition-colors leading-snug">
                        {item.titleLine1}
                        <br />
                        {item.titleLine2}
                      </h3>
                      <p className="font-mono-tech text-[11px] text-[#888888] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. SECTION /03 SELECTED WORK */}
        <section id="work" className="relative border-b border-[#222222] bg-[#0A0A0A]">
          {/* Section Header */}
          <div className="px-6 sm:px-10 py-5 border-b border-[#222222] flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 font-mono-tech text-xs sm:text-sm tracking-widest uppercase">
              <span className="text-neutral-400">/03</span>
              <h2 className="text-white font-medium">SELECTED WORK</h2>
            </div>
            <span className="text-[11px] font-mono-tech text-neutral-500 uppercase">
              [ 04 ARCHIVED BUILDS ]
            </span>
          </div>

          {/* 2x2 Showcase Framed with '+' Borders */}
          <div className="relative flex">
            {/* Left '+' decorative gutter */}
            <div
              aria-hidden="true"
              className="hidden md:flex w-8 shrink-0 border-r border-[#222222] flex-col items-center justify-around py-4 text-[10px] font-mono-tech text-neutral-600 select-none"
            >
              {Array.from({length: 11}).map((_, i) => (
                <span key={i}>+</span>
              ))}
            </div>

            {/* 2x2 Cards Grid */}
            <div className="flex-1 p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group text-left bg-[#111111] border border-[#222222] hover:border-[#DFFF00] transition-colors duration-150 chamfer-br flex flex-col overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DFFF00]"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] w-full bg-[#0C0C0C] border-b border-[#222222] overflow-hidden">
                    {!imgErrors[project.id] ? (
                      <img
                        src={project.image}
                        alt={`${project.code} — ${project.category}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((prev) => ({...prev, [project.id]: true}))}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full hud-grid-bg flex items-center justify-center p-4">
                        <span className="font-display text-lg text-[#DFFF00] tracking-widest">
                          {project.code}
                        </span>
                      </div>
                    )}

                    {/* Top-right year badge */}
                    <span className="absolute top-3 right-3 bg-[#0A0A0A]/90 border border-[#DFFF00]/40 px-2.5 py-0.5 text-[10px] font-mono-tech text-[#DFFF00]">
                      {project.year}
                    </span>
                  </div>

                  {/* Card Footer with Title, Category, Description & Arrow Button */}
                  <div className="p-5 flex items-end justify-between gap-4 flex-1">
                    <div className="space-y-2 min-w-0">
                      <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#DFFF00] uppercase tracking-wider">
                        <span>{project.category}</span>
                        <span className="text-neutral-600" aria-hidden="true">/</span>
                        <span className="text-neutral-400">{project.year}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#DFFF00] transition-colors tracking-wide uppercase">
                        {project.code}
                      </h3>
                      <p className="font-mono-tech text-xs text-[#888888] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                    <span className="w-9 h-9 border border-[#2A2A2A] group-hover:bg-[#DFFF00] group-hover:border-[#DFFF00] group-hover:text-[#0A0A0A] text-neutral-300 flex items-center justify-center transition-colors duration-150 shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Right '+' decorative gutter */}
            <div
              aria-hidden="true"
              className="hidden md:flex w-8 shrink-0 border-l border-[#222222] flex-col items-center justify-around py-4 text-[10px] font-mono-tech text-neutral-600 select-none"
            >
              {Array.from({length: 9}).map((_, i) => (
                <span key={i}>+</span>
              ))}
            </div>
          </div>
        </section>

        {/* 5. BOTTOM BENTO GRID (/04, /05, /06) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#222222] bg-[#0E0E0E] divide-y lg:divide-y-0 lg:divide-x divide-[#222222]">
          {/* /04 DEPLOY WITH GURUDA CYBER */}
          <div id="resistance" className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs text-neutral-400 mb-3">/04</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight text-white mb-4 text-balance">
                DEPLOY WITH GURUDA CYBER
              </h2>
              <p className="font-mono-tech text-xs text-[#888888] leading-relaxed max-w-xs">
                Structured thinking, clean execution, and systems built to hold up under pressure. Let&apos;s start your build.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => openContact()}
                className="inline-flex items-center justify-between gap-6 bg-[#DFFF00] text-[#0A0A0A] px-5 py-3 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors duration-150 cursor-pointer chamfer-br whitespace-nowrap"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* /05 SYSTEM STATUS */}
          <div id="status" className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono-tech text-xs text-neutral-400 mb-3">/05</p>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-white mb-5">
                SYSTEM STATUS
              </h2>

              <div className="space-y-3.5 text-[11px] font-mono-tech">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400 w-24 shrink-0">CPU_USAGE</span>
                  {renderSegmentedBar(cpuSegments)}
                  <span className="text-white w-28 text-right shrink-0">{cpuUsage}%</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-400 w-24 shrink-0">MEMORY</span>
                  {renderSegmentedBar(memSegments)}
                  <span className="text-[#DFFF00] w-28 text-right shrink-0">8.6 GB / 16 GB</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-400 w-24 shrink-0">UPTIME</span>
                  <div className="flex-1 mx-3 h-px bg-[#262626]" />
                  <span className="text-neutral-200 w-28 text-right shrink-0">{formatUptime(uptimeSeconds)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-400 w-24 shrink-0">NETWORK</span>
                  <div className="flex-1 mx-3 h-px bg-[#262626]" />
                  <span className="text-[#DFFF00] w-28 text-right shrink-0">SECURE</span>
                </div>
              </div>
            </div>

            <div className="border border-[#DFFF00]/45 bg-[#121409] px-3.5 py-2.5 text-[11px] font-mono-tech tracking-wider text-white flex items-center justify-between">
              <span>ALL SYSTEMS OPERATIONAL</span>
              <span className="text-[#DFFF00]">OK</span>
            </div>
          </div>

          {/* /06 SUBSCRIBE TO SIGNAL */}
          <div id="signal" className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono-tech text-xs text-neutral-400 mb-3">/06</p>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-white mb-3">
                SUBSCRIBE TO SIGNAL
              </h2>
              <p className="font-mono-tech text-xs text-[#888888] leading-relaxed mb-5">
                Updates on trends, drops, and experiments from the lab.
              </p>

              <form onSubmit={handleSubscribe} className="flex items-stretch gap-2" noValidate>
                <label htmlFor="signal-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="signal-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (subscribeState !== 'idle') setSubscribeState('idle');
                  }}
                  placeholder="ENTER EMAIL"
                  className="flex-1 min-w-0 bg-[#141414] border border-[#2A2A2A] px-3.5 py-2.5 text-xs font-mono-tech text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#DFFF00]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#DFFF00] text-[#0A0A0A] px-4 py-2.5 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>

              {subscribeState === 'error' && (
                <p className="mt-2 text-[11px] font-mono-tech text-[#DFFF00]">
                  &gt; ERR: INVALID SIGNAL ADDRESS
                </p>
              )}
              {subscribeState === 'success' && (
                <p className="mt-2 text-[11px] font-mono-tech text-[#DFFF00]">
                  &gt; SIGNAL LOCKED: {subscribedAddress}
                </p>
              )}
            </div>

            {/* Animated Hazard Stripe Strip */}
            <div className="relative h-5 w-full overflow-hidden border-t border-[#222222] bg-[#0E0E0E]" aria-hidden="true">
              <div className="absolute inset-0 hazard-stripes-muted" />
              <div className="absolute inset-0 hazard-stripe-mask overflow-hidden">
                <div className="h-full w-1/2 animate-hazard-sweep" />
              </div>
            </div>
          </div>
        </section>

        {/* 6. FOOTER */}
        <footer className="bg-[#0A0A0A]">
          <div className="px-6 sm:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-[#222222]">
            {/* Brand Info */}
            <div className="lg:col-span-3 space-y-4">
              <div className="inline-flex items-center gap-2 text-white font-display font-bold text-base tracking-wider uppercase">
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current text-white" aria-hidden="true">
                  <rect x="2" y="2" width="5" height="5" />
                  <rect x="11" y="2" width="5" height="5" />
                  <rect x="6.5" y="9" width="5" height="5" />
                  <rect x="11" y="13" width="5" height="5" />
                </svg>
                <span>Guruda Cyber</span>
              </div>
              <p className="font-mono-tech text-[11px] text-[#888888] leading-relaxed">
                © 2026 Guruda Cyber
                <br />
                ALL RIGHTS RESERVED.
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-3 font-mono-tech text-xs">
              <h3 className="text-white font-bold uppercase tracking-wider">NAVIGATION</h3>
              <ul className="space-y-1.5 text-[#888888] text-[11px]">
                <li><a href="#work" className="hover:text-[#DFFF00] transition-colors">Work</a></li>
                <li><a href="#principles" className="hover:text-[#DFFF00] transition-colors">Services</a></li>
                <li><a href="#resistance" className="hover:text-[#DFFF00] transition-colors">About</a></li>
                <li><a href="#status" className="hover:text-[#DFFF00] transition-colors">Labs</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => openContact()}
                    className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:col-span-2 space-y-3 font-mono-tech text-xs">
              <h3 className="text-white font-bold uppercase tracking-wider">RESOURCES</h3>
              <ul className="space-y-1.5 text-[#888888] text-[11px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setManifestoOpen(true)}
                    className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                  >
                    Manifesto
                  </button>
                </li>
                <li><a href="#principles" className="hover:text-[#DFFF00] transition-colors">Style Guide</a></li>
                <li><a href="#signal" className="hover:text-[#DFFF00] transition-colors">Newsletter</a></li>
                <li><a href="#work" className="hover:text-[#DFFF00] transition-colors">Case Studies</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => openContact('CAREERS')}
                    className="hover:text-[#DFFF00] transition-colors cursor-pointer"
                  >
                    Careers
                  </button>
                </li>
              </ul>
            </div>

            {/* Socials */}
            <div className="lg:col-span-2 space-y-3 font-mono-tech text-xs">
              <h3 className="text-white font-bold uppercase tracking-wider">SOCIALS</h3>
              <ul className="space-y-1.5 text-[#888888] text-[11px]">
                <li><a href="#signal" className="hover:text-[#DFFF00] transition-colors">X (Twitter)</a></li>
                <li><a href="#signal" className="hover:text-[#DFFF00] transition-colors">Discord</a></li>
                <li><a href="#work" className="hover:text-[#DFFF00] transition-colors">GitHub</a></li>
                <li><a href="#work" className="hover:text-[#DFFF00] transition-colors">Behance</a></li>
                <li><a href="#work" className="hover:text-[#DFFF00] transition-colors">YouTube</a></li>
              </ul>
            </div>

            {/* Global Node + Dotted World Map */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-mono-tech text-xs text-white font-bold uppercase tracking-wider">
                GLOBAL NODE
              </h3>
              <WorldNodeMap />
            </div>
          </div>

          {/* Bottom Hazard Bar */}
          <div className="flex items-stretch h-10 bg-[#0A0A0A]">
            <div className="flex-1 hazard-stripes-bright" aria-hidden="true" />
            <div className="px-6 sm:px-10 bg-[#0A0A0A] border-x border-[#222222] flex items-center justify-center font-mono-tech text-xs tracking-widest text-neutral-300 whitespace-nowrap shrink-0">
              <span>&gt; ACCESS GRANTED</span>
              <span className="text-[#DFFF00] animate-terminal-blink">_</span>
            </div>
            <div className="flex-1 hazard-stripes-bright" aria-hidden="true" />
          </div>
        </footer>
      </main>

      {/* Modals */}
      <ManifestoModal
        open={manifestoOpen}
        onClose={() => setManifestoOpen(false)}
        onStartProject={() => openContact()}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(code) => {
          setSelectedProject(null);
          openContact(code);
        }}
      />
      <ContactModal
        open={contactOpen}
        initialRefProject={contactRefProject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
