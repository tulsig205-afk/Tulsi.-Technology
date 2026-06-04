'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Custom Emerald Theme Icons
const BackArrowIcon = () => (
  <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

export default function CivicPortfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(0);

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const trackers = [
    {
      id: 0,
      title: "RTI Request: Panchayati Raj",
      ref: "REF: PRD/RTI/2026/0482",
      target: "Panchayati Raj Directorate",
      status: "FIRST APPEAL ACTIVE",
      statusColor: "text-amber-400 bg-amber-950/20 border-amber-500/20",
      subject: "Investigation into village-level development fund distribution, audit discrepancies, and public tender allocations for secondary roads.",
      metric: "42 Days Elapsed",
      percent: 60
    },
    {
      id: 1,
      title: "Public Grievance: Jansunwai",
      ref: "REF: JSW-94038102",
      target: "Jansunwai Grievance Portal",
      status: "INVESTIGATION PENDING",
      statusColor: "text-cyan-400 bg-cyan-950/20 border-cyan-500/20",
      subject: "Formal resolution petition addressing administrative delays in local drinking water pipelines, sewage flow bottlenecks, and sanitation access points.",
      metric: "Last Updated: 2d ago",
      percent: 45
    },
    {
      id: 2,
      title: "1kW Rural Utility Audit",
      ref: "REF: INFRA-UT-931",
      target: "Rural Infrastructure Monitors",
      status: "VERIFIED & ARCHIVED",
      statusColor: "text-emerald-400 bg-emerald-950/20 border-emerald-500/20",
      subject: "Physical verification audit tracking load consistency, connection density, and solar distribution grids for 50 isolated dwellings.",
      metric: "94% Connected (47/50)",
      percent: 100
    }
  ];

  return (
    <div className="min-h-screen bg-[#040707] text-slate-200 font-sans selection:bg-emerald-500/30 overflow-hidden relative">
      
      {/* Background Grid (Scientific, compact grid layout) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#081b14_1px,transparent_1px),linear-gradient(to_bottom,#081b14_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Emerald Ambient Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-teal-950/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Header / Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#040707]/95 backdrop-blur-md border-b border-emerald-950/80 py-4 shadow-lg shadow-emerald-950/25' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-400 via-teal-600 to-green-500 p-[1.5px] shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/20 transition-all duration-300">
              <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#040707] text-sm font-bold tracking-wider text-white">
                Ω
              </span>
            </span>
            <span className="text-xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 group-hover:from-white group-hover:to-emerald-400 transition-all duration-300">
              Tulsi&apos;s Technology
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-emerald-950/20 p-1 rounded-full border border-emerald-900/40 backdrop-blur-sm">
            <Link href="/" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-emerald-950/50 rounded-full transition-all duration-300">
              Home
            </Link>
            <Link href="/tech" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-emerald-950/50 rounded-full transition-all duration-300">
              Tech
            </Link>
            <Link href="/dev" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-emerald-950/50 rounded-full transition-all duration-300">
              Development
            </Link>
            <Link href="/creative" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-emerald-950/50 rounded-full transition-all duration-300">
              Creative
            </Link>
            <Link href="/civic" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-emerald-400 bg-emerald-950/30 rounded-full border border-emerald-500/20 transition-all duration-300">
              Civic
            </Link>
          </nav>

          <Link href="/contact" className="hidden md:inline-flex relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300 group-hover:scale-105" />
            <span className="relative flex px-6 py-2.5 rounded-full bg-[#040707] text-xs font-semibold tracking-wider uppercase text-white transition-colors duration-300 group-hover:bg-transparent">
              Get in Touch
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50 rounded-lg transition-all duration-300"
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

      {/* Hero Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-6 max-w-7xl mx-auto z-10">
        <Link href="/" className="inline-flex items-center gap-2 group text-xs text-slate-500 hover:text-emerald-400 font-semibold tracking-wider uppercase mb-6 transition-all duration-300">
          <BackArrowIcon />
          Back to Hub
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-950/10 text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-4 shadow-[0_0_10px_rgba(52,211,153,0.1)]">
              Pillar 03 // Social Impact
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6">
              Civic Action & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 drop-shadow-[0_0_20px_rgba(52,211,153,0.25)]">
                Institutional Transparency
              </span>
            </h1>
            <p className="text-lg text-slate-400 font-light leading-relaxed max-w-3xl">
              We leverage public records regulations, central grievance systems, and open-source data analytics to foster accountability, track infrastructural delivery, and democratize public information access.
            </p>
          </div>
          <div className="lg:col-span-4 border border-emerald-500/10 bg-emerald-950/5 rounded-3xl p-6 relative">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheckIcon />
              Ethics & Standards
            </h3>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              We operate exclusively within standard regulatory parameters (Right to Information Act, centralized public grievance redress boards) to build audits based on verified government responses.
            </p>
          </div>
        </div>
      </section>

      {/* Active Trackers Dashboard Grid */}
      <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto relative z-10 border-t border-emerald-950/40">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3 font-mono">LIVE_TELEMETRY_PORTAL</h2>
            <h3 className="text-3xl md:text-5xl font-black text-white">Active Case Trackers</h3>
          </div>
          <p className="text-slate-400 max-w-md font-light leading-relaxed">
            Real-time status updates of public data audits, grievance filings, and infrastructure integrity checks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {trackers.map((item) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden rounded-2xl border bg-slate-950/30 p-6 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 hover:bg-[#070b09]/60 ${
                selectedCase === item.id ? 'border-emerald-500/40' : 'border-emerald-950/60'
              }`}
              onClick={() => setSelectedCase(item.id)}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">{item.ref}</span>
                  <span className={`text-[9px] font-mono px-2.5 py-0.5 border rounded font-bold ${item.statusColor}`}>
                    {item.status}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                  {item.title}
                </h4>
                
                <span className="text-[10px] font-mono text-emerald-400 font-semibold block mb-4 uppercase tracking-wider">
                  Target: {item.target}
                </span>

                <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                  {item.subject}
                </p>
              </div>

              {/* Progress/Metric footer */}
              <div className="border-t border-emerald-950/50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-mono text-slate-500">{item.metric}</span>
                <div className="w-24 bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-1 rounded-full" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study / Legal Pipeline (Timeline UI) */}
      <section className="py-16 md:py-28 px-6 max-w-7xl mx-auto relative z-10 border-t border-emerald-950/20 bg-[#040808]/20">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3 font-mono">COMPLIANCE_PIPELINE</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white mb-6">The RTI Application Lifecycle</h3>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            A standardized step-by-step procedural workflow governing the lifecycle of a legal public records inquiry under Right to Information guidelines.
          </p>
        </div>

        {/* Timeline Path UI */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-emerald-950/60 -translate-y-1/2 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {[
              {
                step: "01",
                title: "Drafting & Reference",
                status: "COMPLETED",
                statusClass: "text-emerald-400 border-emerald-500/20 bg-emerald-950/10",
                desc: "Structuring exact queries, pinpointing the public information officer, referencing appropriate sub-sections, and verifying payment token procedures."
              },
              {
                step: "02",
                title: "Filing & Registry",
                status: "COMPLETED",
                statusClass: "text-emerald-400 border-emerald-500/20 bg-emerald-950/10",
                desc: "Despatching application via Speed Post. Receiving official tracking numbers and logging into the registry tracker to initiate the 30-day response counter."
              },
              {
                step: "03",
                title: "First Appeal",
                status: "IN PROGRESS",
                statusClass: "text-amber-400 border-amber-500/20 bg-amber-950/10 animate-pulse",
                desc: "If response window expires or received payload is unsatisfactory, filing a formal appeal with the designated First Appellate Authority for legal escalation."
              },
              {
                step: "04",
                title: "Hearing & Resolution",
                status: "QUEUED",
                statusClass: "text-slate-500 border-slate-800 bg-slate-900/10",
                desc: "Attending appeal hearing, obtaining absolute compliance orders, extracting database files, and archiving inputs in the civic ledger."
              }
            ].map((node, idx) => (
              <div key={idx} className="border border-emerald-950/60 bg-slate-950/80 p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-emerald-500/20">{node.step}</span>
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 border rounded ${node.statusClass}`}>
                      {node.status}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{node.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{node.desc}</p>
                </div>
              </div>
            ))}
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
            <Link href="/" className="hover:text-slate-400 transition-colors duration-300">Home</Link>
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
