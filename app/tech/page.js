'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Custom icons
const BackArrowIcon = () => (
  <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const TerminalIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

export default function TechPortfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [requestsCount, setRequestsCount] = useState(642890);
  const [cpuUsage, setCpuUsage] = useState(32);
  const [memoryUsage, setMemoryUsage] = useState(58.4);
  const [logs, setLogs] = useState([
    { id: 1, time: '21:07:01', level: 'SYSTEM', message: 'n8n workflow engine status: ACTIVE' },
    { id: 2, time: '21:07:02', level: 'ROUTER', message: 'Inbound Webhook received [Stripe Webhook Event]' },
    { id: 3, time: '21:07:03', level: 'WORKER', message: 'Payload parsed & verified successfully' },
    { id: 4, time: '21:07:04', level: 'DB_SYNC', message: 'Synchronized event transaction record (ID: txn_94285)' },
  ]);

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Terminal simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Increment request count
      setRequestsCount(prev => prev + Math.floor(Math.random() * 4) + 1);
      
      // Jitter CPU and Memory usages slightly
      setCpuUsage(prev => {
        const change = (Math.random() * 6 - 3).toFixed(1);
        const next = parseFloat(prev) + parseFloat(change);
        return Math.max(10, Math.min(90, next)).toFixed(1);
      });

      setMemoryUsage(prev => {
        const change = (Math.random() * 1 - 0.5).toFixed(1);
        const next = parseFloat(prev) + parseFloat(change);
        return Math.max(50, Math.min(65, next)).toFixed(1);
      });

      // Add a random log sometimes
      if (Math.random() > 0.4) {
        const logLevels = ['SYSTEM', 'ROUTER', 'WORKER', 'DB_SYNC', 'CACHE'];
        const logMessages = [
          'Cleared expired session Cache keys (Redis)',
          'Sync payload executed in 14ms',
          'Scheduled cron trigger: fetch_analytics_metrics',
          'API Gateway Route status check: 200 OK',
          'n8n trigger: processed customer onboarding workflow',
          'Triggering background thumbnail generation worker'
        ];
        const randomLevel = logLevels[Math.floor(Math.random() * logLevels.length)];
        const randomMsg = logMessages[Math.floor(Math.random() * logMessages.length)];
        
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

        setLogs(prev => [
          ...prev.slice(1),
          { id: Date.now(), time: timeStr, level: randomLevel, message: randomMsg }
        ]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d1527_1px,transparent_1px),linear-gradient(to_bottom,#0d1527_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Cybernetic Neon Ambient Glows */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[60%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Header / Navigation */}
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
            <Link href="/" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-full transition-all duration-300">
              Home
            </Link>
            <Link href="/tech" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/30 rounded-full border border-cyan-500/20 transition-all duration-300">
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

      {/* Hero Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-6 max-w-7xl mx-auto z-10">
        <Link href="/" className="inline-flex items-center gap-2 group text-xs text-slate-500 hover:text-cyan-400 font-semibold tracking-wider uppercase mb-6 transition-all duration-300">
          <BackArrowIcon />
          Back to Hub
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Pillar 01 // Engineering
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6">
              Automation & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                Autonomous Systems
              </span>
            </h1>
            <p className="text-lg text-slate-400 font-light leading-relaxed max-w-2xl">
              We design, build, and deploy highly resilient automation loops, integration layers, and real-time middleware. By bridging n8n logic triggers with serverless cloud infrastructure, we build self-sustaining web systems.
            </p>
          </div>
          <div className="lg:col-span-4 border border-cyan-500/10 bg-cyan-950/5 rounded-3xl p-6 relative group overflow-hidden">
            <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Core Competencies
            </h3>
            <ul className="space-y-4">
              {[
                'n8n Integration Pipelines',
                'Serverless Node.js Microservices',
                'Cron Daemon Automations',
                'Secure Webhook Management',
                'Dockerized Cloud Infrastructure'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Live Dashboard Mockup Section */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="border border-slate-800/80 bg-slate-950/40 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl shadow-cyan-950/5">
          {/* Dashboard Header Bar */}
          <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-950/70">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="h-4 w-px bg-slate-800" />
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <TerminalIcon />
                <span>root@system-daemon:~</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-emerald-400 font-mono">LIVE_TELEMETRY</span>
            </div>
          </div>

          {/* Grid Content */}
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left/Middle Column: Stats Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Stat 1: Total API Requests */}
              <div className="border border-slate-900 bg-slate-950/50 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Total Request Count</span>
                <span className="text-3xl font-extrabold font-mono text-white tracking-tight my-4">
                  {requestsCount.toLocaleString()}
                </span>
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
                  <span>▲ +18.4% this hour</span>
                </div>
              </div>

              {/* Stat 2: Uptime */}
              <div className="border border-slate-900 bg-slate-950/50 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Gateway Uptime</span>
                <span className="text-3xl font-extrabold font-mono text-white tracking-tight my-4">
                  99.992%
                </span>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <span>uptime since: 48d 14h 2m</span>
                </div>
              </div>

              {/* Stat 3: CPU Load */}
              <div className="border border-slate-900 bg-slate-950/50 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">CPU Core Utilization</span>
                <span className="text-3xl font-extrabold font-mono text-white tracking-tight my-4">
                  {cpuUsage}%
                </span>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-400 h-1.5 rounded-full transition-all duration-300" style={{ width: `${cpuUsage}%` }}></div>
                </div>
              </div>

              {/* Stat 4: Memory Usage */}
              <div className="border border-slate-900 bg-slate-950/50 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Memory Allocation</span>
                <span className="text-3xl font-extrabold font-mono text-white tracking-tight my-4">
                  {memoryUsage}%
                </span>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${memoryUsage}%` }}></div>
                </div>
              </div>

            </div>

            {/* Right Column: Console/Logs output */}
            <div className="border border-slate-900 bg-[#04060b] p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                  <span className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest">Active Stream Logs</span>
                  <span className="text-[10px] bg-cyan-950/40 text-cyan-400 px-2 py-0.5 border border-cyan-500/20 rounded font-mono">
                    TICK_500MS
                  </span>
                </div>
                <div className="space-y-4 font-mono text-xs max-h-[220px] overflow-y-auto">
                  {logs.map((log) => (
                    <div key={log.id} className="transition-all duration-500">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-slate-600">[{log.time}]</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                          log.level === 'SYSTEM' ? 'bg-blue-950/60 text-blue-400 border border-blue-500/20' :
                          log.level === 'ROUTER' ? 'bg-cyan-950/60 text-cyan-400 border border-cyan-500/20' :
                          log.level === 'WORKER' ? 'bg-purple-950/60 text-purple-400 border border-purple-500/20' :
                          'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {log.level}
                        </span>
                      </div>
                      <p className="text-slate-400 pl-4">{log.message}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-900 pt-4 text-[10px] font-mono text-slate-600 flex justify-between">
                <span>Buffer: 100 entries</span>
                <span>Active Webhooks: 14/14 healthy</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Architecture & Workflow Section */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Architectural Blueprint</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white mb-6">Serverless & Pipeline Architecture</h3>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Constructing autonomous event-driven processing pipelines to deliver seamless operations without manual server management overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          
          {/* Step 1 */}
          <div className="border border-slate-800 bg-slate-950/30 p-6 rounded-2xl relative hover:border-cyan-500/30 transition-all duration-300">
            <div className="text-xs font-mono text-cyan-500 font-bold mb-4">STAGE_01 // INGESTION</div>
            <h4 className="text-lg font-bold text-white mb-2">Next.js Edge Routes</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              High-performance Edge API handlers ingest webhooks, perform instant schema verification, validation, and token authentication within milliseconds.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border border-slate-800 bg-slate-950/30 p-6 rounded-2xl relative hover:border-cyan-500/30 transition-all duration-300">
            <div className="text-xs font-mono text-cyan-500 font-bold mb-4">STAGE_02 // LOGIC ROUTING</div>
            <h4 className="text-lg font-bold text-white mb-2">n8n Execution Nodes</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              n8n instances receive payload data, parsing them via graphical multi-branch conditional flows to route payloads to appropriate workers.
            </p>
          </div>

          {/* Step 3 */}
          <div className="border border-slate-800 bg-slate-950/30 p-6 rounded-2xl relative hover:border-cyan-500/30 transition-all duration-300">
            <div className="text-xs font-mono text-cyan-500 font-bold mb-4">STAGE_03 // QUEUED WORKERS</div>
            <h4 className="text-lg font-bold text-white mb-2">Background Executions</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Complex tasks are offloaded to distributed serverless queue nodes, processing database caching, payload encryption, and notifications.
            </p>
          </div>

          {/* Step 4 */}
          <div className="border border-slate-800 bg-slate-950/30 p-6 rounded-2xl relative hover:border-cyan-500/30 transition-all duration-300">
            <div className="text-xs font-mono text-cyan-500 font-bold mb-4">STAGE_04 // STORAGE LAYER</div>
            <h4 className="text-lg font-bold text-white mb-2">State Synchronization</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Synchronizing records back to persistent, partitioned SQL tables. Redis caches frequent queries, maintaining real-time telemetry updates.
            </p>
          </div>

        </div>
      </section>

      {/* Tech Stack Grid */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-slate-950">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">System Stack</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white mb-6">Core Technologies</h3>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            A specialized stack optimized for speed, reliability, and modularity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Tech 1: Next.js */}
          <div className="group border border-slate-800/80 bg-slate-950/40 p-6 rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">Next.js</span>
              <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">v14 / App Router</span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Serving our front-end layer and API gateway handlers. Chosen for optimized caching mechanisms, Edge routes, and high-performance serverless deployments.
            </p>
          </div>

          {/* Tech 2: Node.js */}
          <div className="group border border-slate-800/80 bg-slate-950/40 p-6 rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">Node.js</span>
              <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">ES Modules</span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Powers backend integration microservices, data scrubbing utilities, custom script blocks, and asynchronous telemetry handlers.
            </p>
          </div>

          {/* Tech 3: n8n */}
          <div className="group border border-slate-800/80 bg-slate-950/40 p-6 rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">n8n</span>
              <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">Self-Hosted</span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              The workflow engine coordinating data routing, third-party hooks, and automatic CRM/Slack syncing without writing thousands of lines of API boilerplate.
            </p>
          </div>

          {/* Tech 4: Android Studio */}
          <div className="group border border-slate-800/80 bg-slate-950/40 p-6 rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">Android</span>
              <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">Kotlin / CLI</span>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Utilized for custom mobile endpoints, developing local alert daemons, and orchestrating native system monitoring scripts deployed directly to devices.
            </p>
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
