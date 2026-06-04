'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Custom icons
const BackArrowIcon = () => (
  <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const EnvelopeIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default function Contact() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState('IDLE'); // IDLE, SENDING, SUCCESS, ERROR

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('SENDING');
    
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "bb5ca15f-41ac-47c8-8af5-dab6da6b5e8c",
          name: form.name,
          email: form.email,
          subject: form.subject || "Tulsi's Tech Portfolio Message",
          message: form.message
        })
      });
      const data = await res.json();
      if (res.status === 200 || data.success) {
        setStatus('SUCCESS');
      } else {
        setStatus('ERROR');
      }
    } catch (err) {
      console.error(err);
      setStatus('ERROR');
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setStatus('IDLE');
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d1527_1px,transparent_1px),linear-gradient(to_bottom,#0d1527_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Cybernetic Accent Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none z-0" />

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

          <Link href="/contact" className="hidden md:inline-flex px-5 py-2 text-xs font-semibold tracking-wider uppercase text-cyan-400 bg-cyan-950/30 rounded-full border border-cyan-500/20 transition-all duration-300">
            Contact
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
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 px-6 max-w-7xl mx-auto z-10">
        <Link href="/" className="inline-flex items-center gap-2 group text-xs text-slate-500 hover:text-cyan-400 font-semibold tracking-wider uppercase mb-6 transition-all duration-300">
          <BackArrowIcon />
          Back to Hub
        </Link>
        
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/10 text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-4 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
            Communication Gate
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6">
            Let&apos;s Connect
          </h1>
          <p className="text-lg text-slate-400 font-light leading-relaxed">
            Send a direct message, or find direct contact coordinates below.
          </p>
        </div>
      </section>

      {/* Contact Grid Section */}
      <section className="pb-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info (Strict Placeholders) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Coordinates Card */}
            <div className="border border-slate-800/80 bg-slate-950/40 backdrop-blur-md rounded-2xl p-6 space-y-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-3">
                Secure Coordinates
              </h3>

              {/* Direct Info List */}
              <div className="space-y-4">
                
                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
                    <EnvelopeIcon />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Email Address</div>
                    <a href="mailto:tulsi0568@gmail.com" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors duration-300">
                      tulsi0568@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Line */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
                    <PhoneIcon />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Direct Phone</div>
                    <a href="tel:8726085427" className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors duration-300">
                      8726085427
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
                    <MapPinIcon />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Operational Location</div>
                    <span className="text-sm font-semibold text-white">
                      Ghazipur, Uttar Pradesh, India
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Note on response time */}
            <div className="border border-slate-900 bg-slate-950/20 p-5 rounded-2xl text-xs text-slate-500 leading-relaxed font-light">
              <span className="text-cyan-400 font-semibold block mb-1">RESPONSE PROTOCOL</span>
              Your message is transmitted securely via Web3Forms API. I will review and follow up on your inquiry as soon as possible.
            </div>

          </div>

          {/* Right Column: Contact Form / Success Screen */}
          <div className="lg:col-span-8">
            {status === 'SUCCESS' ? (
              <div className="border border-cyan-500/20 bg-cyan-950/10 backdrop-blur-md rounded-2xl p-8 md:p-12 flex flex-col items-center justify-center text-center min-h-[400px] transition-all duration-500 shadow-lg shadow-cyan-500/5">
                <div className="h-16 w-16 rounded-full bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h4 className="text-3xl font-bold text-white mb-3">Your Request Send</h4>
                <p className="text-slate-400 font-light max-w-sm">Thank you! I will get back to you soon.</p>
                <button 
                  onClick={resetForm} 
                  className="mt-8 px-6 py-3 border border-slate-800 hover:border-slate-700 bg-slate-900/50 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all duration-300"
                >
                  Send New Message
                </button>
              </div>
            ) : (
              <div className="border border-slate-800/80 bg-slate-950/40 backdrop-blur-md rounded-2xl p-8">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-3 mb-6">
                  Compose Request
                </h3>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5 font-bold">Sender Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={form.name} 
                      onChange={handleChange}
                      required
                      disabled={status === 'SENDING'}
                      className="w-full bg-slate-900/40 border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300" 
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={form.email} 
                      onChange={handleChange}
                      required
                      disabled={status === 'SENDING'}
                      className="w-full bg-slate-900/40 border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300" 
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5 font-bold">Subject</label>
                    <input 
                      type="text" 
                      name="subject" 
                      value={form.subject} 
                      onChange={handleChange}
                      disabled={status === 'SENDING'}
                      className="w-full bg-slate-900/40 border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300" 
                      placeholder="Project Collaboration"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1.5 font-bold">Message Content</label>
                    <textarea 
                      name="message" 
                      value={form.message} 
                      onChange={handleChange}
                      required
                      rows={4}
                      disabled={status === 'SENDING'}
                      className="w-full bg-slate-900/40 border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300 resize-none" 
                      placeholder="Detail your request details here..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'SENDING' || !form.name || !form.email || !form.message}
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-slate-800 disabled:to-slate-800 text-slate-900 disabled:text-slate-600 font-bold py-3.5 px-6 rounded-lg shadow-lg disabled:shadow-none hover:shadow-cyan-500/20 transition-all duration-300 text-xs tracking-wider uppercase"
                  >
                    {status === 'SENDING' ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-slate-900" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                  {status === 'ERROR' && (
                    <p className="text-xs text-red-500 font-sans mt-2 text-center">Error: Message transmission failed. Please try again.</p>
                  )}
                </form>
              </div>
            )}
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
