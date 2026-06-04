'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Custom Premium SVG Icons to avoid external dependency issues
const TechIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
  </svg>
);

const CreativeIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 13.5l3 3 6-6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5M3.75 15h16.5" />
  </svg>
);

const CivicIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
  </svg>
);

const DevIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

export default function HomepageHub() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for glass navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d1527_1px,transparent_1px),linear-gradient(to_bottom,#0d1527_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Futuristic Glowing Ambient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/5 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse [animation-delay:2s]" />
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none z-0 animate-pulse [animation-delay:4s]" />

      {/* Top Premium Navigation Bar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#060913]/90 backdrop-blur-md border-b border-slate-800/80 py-4 shadow-lg shadow-cyan-950/10' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-400 via-blue-600 to-fuchsia-500 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:shadow-fuchsia-500/20 transition-all duration-300">
              <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#060913] text-sm font-bold tracking-wider text-white">
                Ω
              </span>
            </span>
            <span className="text-xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 group-hover:from-white group-hover:to-cyan-400 transition-all duration-300">
              Tulsi&apos;s Technology
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-slate-900/55 p-1 rounded-full border border-slate-800/60 backdrop-blur-sm">
            <Link href="/" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/30 rounded-full border border-cyan-500/20 transition-all duration-300">
              Home
            </Link>
            <Link href="/tech" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-full transition-all duration-300">
              Tech
            </Link>
            <Link href="/dev" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-full transition-all duration-300">
              Development
            </Link>
            <Link href="/creative" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-full transition-all duration-300">
              Creative
            </Link>
            <Link href="/civic" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-full transition-all duration-300">
              Civic
            </Link>
          </nav>

          <Link href="/contact" className="hidden md:inline-flex relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-cyan-400">
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300 group-hover:scale-105" />
            <span className="relative flex px-6 py-2.5 rounded-full bg-[#060913] text-xs font-semibold tracking-wider uppercase text-white transition-colors duration-300 group-hover:bg-transparent">
              Get in Touch
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 rounded-lg transition-all duration-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 flex flex-col space-y-4 px-6 py-4 bg-slate-950 border-b border-slate-800 shadow-xl">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white">HOME</Link>
            <Link href="/tech" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white">TECH</Link>
            <Link href="/dev" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white">DEVELOPMENT</Link>
            <Link href="/creative" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white">CREATIVE</Link>
            
            {/* Ensure this Civic link is present and strictly pointing to /civic */}
            <Link href="/civic" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white block">CIVIC</Link>
            
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-4 px-6 py-2 text-sm font-bold text-white bg-blue-600 rounded-full text-center">
              GET IN TOUCH
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        {/* Neon Accent Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-8 animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.1)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          High Performance Portfolio Hub
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-7xl font-black tracking-tight text-slate-100 leading-tight max-w-5xl mb-8">
          Bridging{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 drop-shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            Technology
          </span>
          ,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-500 drop-shadow-[0_0_20px_rgba(240,82,244,0.15)]">
            Content Creation
          </span>{' '}
          &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 drop-shadow-[0_0_20px_rgba(52,211,153,0.15)]">
            Social Impact
          </span>
        </h1>

        {/* Hero Description */}
        <p className="text-lg md:text-xl text-slate-400 max-w-3xl font-light leading-relaxed mb-12">
          An ultra-premium ecosystem showcasing automated systems engineering, cinematic storytelling pipelines, and transparent civic platforms designed for scalable impact.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="#pillars" className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-900 font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 transition-all duration-300 text-sm tracking-wide uppercase">
            Explore Portfolio Pillars
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </a>
          <Link href="/contact" className="flex items-center gap-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white px-8 py-4 rounded-xl transition-all duration-300 text-sm tracking-wide uppercase">
            Let&apos;s Collaborate
          </Link>
        </div>
      </section>

      {/* Core Pillars Section */}
      <section id="pillars" className="w-full py-12 md:py-24 relative z-10 px-6 max-w-7xl mx-auto">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="mb-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Four Pillars of Excellence
            </h2>
          </div>

          {/* RESPONSIVE GRID: grid-cols-1 for mobile, md:grid-cols-2 for desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            
            {/* Card 1: Automation & Systems */}
            <Link href="/tech" className="flex flex-col p-5 sm:p-6 md:p-8 bg-slate-950/50 border border-slate-800 rounded-3xl hover:border-cyan-500/30 hover:bg-cyan-950/5 transition-colors group">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 sm:mb-6 text-cyan-400 group-hover:scale-110 transition-transform">
                <TechIcon />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-cyan-300 transition-colors">
                Automation & Systems
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-400 mb-4 sm:mb-6 flex-grow leading-relaxed">
                Automating workflows using n8n, designing scalable serverless architectures, and deploying cloud operations with strict reliability standards.
              </p>
              <span className="text-xs sm:text-sm font-bold text-cyan-400 hover:text-cyan-300">ENTER TECH SPACE →</span>
            </Link>

            {/* Card 2: Website & App Dev */}
            <Link href="/dev" className="flex flex-col p-5 sm:p-6 md:p-8 bg-slate-950/50 border border-slate-800 rounded-3xl hover:border-amber-500/30 hover:bg-amber-950/5 transition-colors group">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 sm:mb-6 text-amber-400 group-hover:scale-110 transition-transform">
                <DevIcon />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-amber-300 transition-colors">
                Website & App Dev
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-400 mb-4 sm:mb-6 flex-grow leading-relaxed">
                Designing high-performance web applications, engineering robust native mobile apps, and writing clean, scalable codebase with modern toolings.
              </p>
              <span className="text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300">ENTER DEV SPACE →</span>
            </Link>

            {/* Card 3: Cinematic Media */}
            <Link href="/creative" className="flex flex-col p-5 sm:p-6 md:p-8 bg-slate-950/50 border border-slate-800 rounded-3xl hover:border-fuchsia-500/30 hover:bg-fuchsia-950/5 transition-colors group">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 sm:mb-6 text-fuchsia-400 group-hover:scale-110 transition-transform">
                <CreativeIcon />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-fuchsia-300 transition-colors">
                Cinematic Media
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-400 mb-4 sm:mb-6 flex-grow leading-relaxed">
                Directing post-production pipelines, editing ultra-premium cinematic videos, and engineering immersive interactive web visual experiences.
              </p>
              <span className="text-xs sm:text-sm font-bold text-fuchsia-400 hover:text-fuchsia-300">ENTER CREATIVE SPACE →</span>
            </Link>

            {/* Card 4: Civic Transparency */}
            <Link href="/civic" className="flex flex-col p-5 sm:p-6 md:p-8 bg-slate-950/50 border border-slate-800 rounded-3xl hover:border-emerald-500/30 hover:bg-emerald-950/5 transition-colors group">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 sm:mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                <CivicIcon />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-emerald-300 transition-colors">
                Civic Transparency
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-400 mb-4 sm:mb-6 flex-grow leading-relaxed">
                Building open-source tools to democratise institutional intelligence, process public archives, and generate insightful civic records.
              </p>
              <span className="text-xs sm:text-sm font-bold text-emerald-400 hover:text-emerald-300">ENTER CIVIC SPACE →</span>
            </Link>

          </div>
        </div>
      </section>

      {/* Trust & Performance Metrics Banner */}
      <section className="py-12 border-y border-slate-900 bg-slate-950/20 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">99.9%</div>
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-500 mt-2">API Uptime</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-pink-400">1.2M+</div>
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-500 mt-2">Media Plays</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">100%</div>
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-500 mt-2">Open Source</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">50k+</div>
            <div className="text-xs font-semibold tracking-wider uppercase text-slate-500 mt-2">Hours Saved</div>
          </div>
        </div>
      </section>

      {/* Minimalism Footer */}
      <footer className="py-12 px-6 border-t border-slate-900/60 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div>
            © {new Date().getFullYear()} Tulsi&apos;s Technology. Engineered for Speed & Impact.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/tech" className="hover:text-cyan-400 transition-colors duration-300">Technology</Link>
            <Link href="/dev" className="hover:text-amber-400 transition-colors duration-300">Development</Link>
            <Link href="/creative" className="hover:text-fuchsia-400 transition-colors duration-300">Creative</Link>
            <Link href="/civic" className="hover:text-emerald-400 transition-colors duration-300">Civic</Link>
            <Link href="/contact" className="hover:text-white transition-colors duration-300">Contact</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
