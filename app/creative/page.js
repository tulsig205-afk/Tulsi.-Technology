'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Custom Icons for Cinematic Vibe
const BackArrowIcon = () => (
  <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const PlayIcon = () => (
  <svg className="w-12 h-12 text-rose-500 group-hover:text-rose-400 transition-colors duration-300 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const FilmIcon = () => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6h16.5M3.75 12h16.5M3.75 18h16.5M9 3.75h1.5m-1.5 16.5h1.5m4.5-16.5h1.5m-1.5 16.5h1.5" />
  </svg>
);

export default function CreativePortfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePrompt, setActivePrompt] = useState(null);
  const [videos, setVideos] = useState([]);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Handle scroll event for navigation styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch YouTube videos from local API route
  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await fetch('/api/youtube');
        const data = await res.json();
        if (data.success && data.videos && data.videos.length > 0) {
          setVideos(data.videos);
        }
      } catch (error) {
        console.error('Error loading YouTube videos:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  const galleryItems = [
    {
      id: 1,
      title: "The Haunted Ancestral Haveli",
      aspect: "aspect-video", // 16:9
      image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: atmospheric dark Indian horror haveli, decaying architecture, blood red moon glow, hyper-detailed, unreal engine 5 render, cinematic lighting --ar 16:9",
      scene: "Scene 03 // Arrival at Dusk"
    },
    {
      id: 2,
      title: "Shadow Entity Manifestation",
      aspect: "aspect-[9/16]", // 9:16 portrait
      image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: terrifying shadow entity with glowing crimson embers for eyes, standing in foggy corridor, dark fantasy art, photography style --ar 9:16",
      scene: "Scene 08 // The Corridor Encounter"
    },
    {
      id: 3,
      title: "The Whispering Ritual Woods",
      aspect: "aspect-[4/3]",
      image: "https://images.unsplash.com/photo-1518887570146-0612132dd618?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: eerie twisted dense forest, hanging totems, glowing purple energy cracks in soil, dark realism, foggy depth --ar 4:3",
      scene: "Scene 12 // Unholy Ground"
    },
    {
      id: 4,
      title: "Corrupted Memory Fragment",
      aspect: "aspect-square", // 1:1
      image: "https://images.unsplash.com/photo-1504701954957-2390f806e9b4?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: double exposure of a Victorian woman face merging with static noise and dark ash particles, haunting expression, surrealism --ar 1:1",
      scene: "Scene 15 // Flashback sequence"
    },
    {
      id: 5,
      title: "Sacrificial Altar Chamber",
      aspect: "aspect-video", // 16:9
      image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: stone altar chamber under ancient roots, candle lights, floating particles, volumetric smoke, photorealistic horror --ar 16:9",
      scene: "Scene 22 // The Final Hour"
    },
    {
      id: 6,
      title: "Possessed Relic Artifact",
      aspect: "aspect-[9/16]", // 9:16
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600",
      prompt: "/imagine prompt: floating ancient brass pocket watch with dark smoke leaking from cracks, macro lens, photorealistic, cinematic horror --ar 9:16",
      scene: "Scene 05 // Discovery"
    }
  ];

  return (
    <div className="min-h-screen bg-[#040409] text-slate-200 font-sans selection:bg-rose-500/30 overflow-hidden relative">
      
      {/* Background Grid (Denser, darker grid for filmic feel) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140b1b_1px,transparent_1px),linear-gradient(to_bottom,#140b1b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Cinematic Ambient Glows */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-rose-950/10 rounded-full blur-[120px] pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-[50%] right-[-10%] w-[600px] h-[600px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse [animation-delay:3s]" />
      <div className="absolute bottom-[5%] left-[-10%] w-[500px] h-[500px] bg-fuchsia-950/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Header / Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#040409]/95 backdrop-blur-md border-b border-purple-950/80 py-4 shadow-lg shadow-purple-950/25' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="h-10 w-10 rounded-lg bg-gradient-to-br from-rose-500 via-purple-600 to-fuchsia-500 p-[1.5px] shadow-lg shadow-purple-500/20 group-hover:shadow-rose-500/20 transition-all duration-300">
              <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#040409] text-sm font-bold tracking-wider text-white">
                Ω
              </span>
            </span>
            <span className="text-xl font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 group-hover:from-white group-hover:to-rose-400 transition-all duration-300">
              Tulsi&apos;s Technology
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-purple-950/20 p-1 rounded-full border border-purple-900/40 backdrop-blur-sm">
            <Link href="/" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-purple-950/50 rounded-full transition-all duration-300">
              Home
            </Link>
            <Link href="/tech" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-purple-950/50 rounded-full transition-all duration-300">
              Tech
            </Link>
            <Link href="/dev" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-purple-950/50 rounded-full transition-all duration-300">
              Development
            </Link>
            <Link href="/creative" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-rose-400 bg-rose-950/30 rounded-full border border-rose-500/20 transition-all duration-300">
              Creative
            </Link>
            <Link href="/civic" className="px-5 py-2 text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-slate-100 hover:bg-purple-950/50 rounded-full transition-all duration-300">
              Civic
            </Link>
          </nav>

          <Link href="/contact" className="hidden md:inline-flex relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-rose-400">
            <span className="absolute inset-0 bg-gradient-to-r from-rose-400 to-fuchsia-500 transition-all duration-300 group-hover:scale-105" />
            <span className="relative flex px-6 py-2.5 rounded-full bg-[#040409] text-xs font-semibold tracking-wider uppercase text-white transition-colors duration-300 group-hover:bg-transparent">
              Get in Touch
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-400/50 rounded-lg transition-all duration-300"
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
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 max-w-7xl mx-auto z-10">
        <Link href="/" className="inline-flex items-center gap-2 group text-xs text-slate-500 hover:text-rose-400 font-semibold tracking-wider uppercase mb-6 transition-all duration-300">
          <BackArrowIcon />
          Back to Hub
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/20 bg-rose-950/10 text-xs font-semibold text-rose-400 tracking-wider uppercase mb-4 shadow-[0_0_10px_rgba(244,63,94,0.1)]">
              Pillar 02 // Creative Studio
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6">
              Immersive Horror <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-fuchsia-400 to-purple-500 drop-shadow-[0_0_20px_rgba(244,63,94,0.25)]">
                Cinematic Media
              </span>
            </h1>
            <p className="text-lg text-slate-400 font-light leading-relaxed max-w-2xl mb-8">
              Welcome to the storytelling refinery. We construct highly atmospheric, episodic digital horror experiences by blending traditional narration methodologies with custom generative art prompt pipelines.
            </p>

            {/* Featured Project Showcase: Khuni Monday */}
            <div className="border border-rose-950/60 bg-rose-950/10 p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-rose-500/10 text-rose-400 border-l border-b border-rose-950 px-3 py-1 text-[10px] font-mono font-bold tracking-widest uppercase">
                FEATURED PROJECT
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors duration-300">Khuni Monday</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed mb-4">
                A 30-60 minute episodic psychological horror series focusing on local folklore, supernatural occurrences, and ambient spatial sound design, accompanied by high-fidelity AI-engineered visual sets.
              </p>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-rose-400 font-semibold">Format: 4K YouTube Feed</span>
                <span className="text-slate-600">|</span>
                <span className="text-rose-400 font-semibold">Updated Automatically</span>
              </div>
            </div>
          </div>

          {/* Epic Media Embed Preview Placeholder / YouTube Player */}
          <div id="teaser-player" className="lg:col-span-5 relative">
            <div className="relative aspect-video lg:aspect-[4/3] rounded-3xl border border-rose-900/40 bg-slate-950/80 overflow-hidden shadow-2xl shadow-rose-950/20">
              {selectedVideoId || (videos.length > 0) ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideoId || videos[0].id}?autoplay=${selectedVideoId ? 1 : 0}`}
                  title="Khuni Monday Video Player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              ) : (
                <div className="w-full h-full flex items-center justify-center relative group cursor-pointer">
                  {/* Cinematic Background Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=800" 
                    alt="Cinematic Horror Scene Teaser Preview" 
                    className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                  />
                  {/* Outer scanning frame lines */}
                  <div className="absolute top-4 left-4 text-[9px] font-mono text-rose-500/60 z-10">REC [●] 24FPS</div>
                  <div className="absolute bottom-4 right-4 text-[9px] font-mono text-rose-500/60 z-10">TC 00:14:28:11</div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-rose-950/40 via-transparent to-purple-950/30 pointer-events-none z-10" />
                  
                  {/* Floating glow blob */}
                  <div className="absolute w-24 h-24 bg-rose-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none z-10" />

                  {/* Play Button Overlay */}
                  <div className="relative z-20 flex flex-col items-center gap-3">
                    <div className="h-20 w-20 rounded-full bg-slate-900/90 border border-rose-500/30 flex items-center justify-center group-hover:scale-110 group-hover:border-rose-500/50 transition-all duration-300 shadow-xl shadow-black/85">
                      <PlayIcon />
                    </div>
                    <span className="text-xs font-bold font-mono text-slate-400 group-hover:text-rose-400 uppercase tracking-widest transition-colors duration-300">
                      Play Concept Teaser
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Production Pipeline Section */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto relative z-10 border-t border-purple-950/40 bg-[#05050d]/40">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">Operational Workflow</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white mb-6">Our Production Pipeline</h3>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Structuring the creative process from raw ideas into highly immersive digital assets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: "STAGE_01",
              title: "Script & Lore Draft",
              desc: "Deep research into regional mythology and haunted occurrences. Constructing narration timelines and dialogue architectures.",
              color: "border-rose-950/60 hover:border-rose-500/40"
            },
            {
              step: "STAGE_02",
              title: "AI Visual Prompts",
              desc: "Engineering complex parameters in Midjourney/SDXL. Iterating details to extract specific dark folk gothic aesthetics.",
              color: "border-purple-950/60 hover:border-purple-500/40"
            },
            {
              step: "STAGE_03",
              title: "Atmospheric Audio",
              desc: "Recording raw custom narration alongside spatial binaural editing, deep hum layers, and Foley background triggers.",
              color: "border-fuchsia-950/60 hover:border-fuchsia-500/40"
            },
            {
              step: "STAGE_04",
              title: "Timeline Assembly",
              desc: "Pacing clips inside professional timelines, applying customized spectral noise elements, and cinematic dark color tones.",
              color: "border-pink-950/60 hover:border-pink-500/40"
            }
          ].map((item, idx) => (
            <div key={idx} className={`border bg-slate-950/30 p-6 rounded-2xl relative transition-all duration-300 ${item.color}`}>
              <div className="text-xs font-mono text-rose-400 font-bold mb-4">{item.step}</div>
              <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Prompts & Concept Art Gallery */}
      <section className="py-16 md:py-28 px-6 max-w-7xl mx-auto relative z-10 border-t border-purple-950/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">Conceptual Art Boards</h2>
            <h3 className="text-3xl md:text-5xl font-black text-white">Visual Prompts Gallery</h3>
          </div>
          <p className="text-slate-400 max-w-md font-light leading-relaxed">
            Hover over any placeholder card to inspect the custom prompt syntaxes designed to produce dark horror aesthetics.
          </p>
        </div>

        {/* Masonry-Style Grid for concept blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(videos.length > 0 ? videos.slice(0, 6) : galleryItems).map((item) => {
            const isYouTube = !!item.id && typeof item.id === 'string' && item.id.length < 15;
            const videoId = isYouTube ? item.id : null;
            const title = item.title;
            const image = item.image;
            const aspect = isYouTube ? "aspect-video" : item.aspect;
            
            // Dynamic metadata
            const label = isYouTube 
              ? `RELEASED // ${new Date(item.published).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` 
              : item.scene;
              
            const promptText = isYouTube 
              ? `/imagine prompt: cinematic still from "Khuni Monday: ${title}", high-fidelity animated horror, dark shadows, volumetric smoke, photorealistic --ar 16:9`
              : item.prompt;

            const isCurrentlyPlaying = selectedVideoId === videoId || (!selectedVideoId && videoId && videos[0]?.id === videoId);

            return (
              <div 
                key={videoId || item.id} 
                onClick={() => {
                  if (videoId) {
                    setSelectedVideoId(videoId);
                    document.getElementById('teaser-player')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className={`group relative overflow-hidden rounded-2xl border bg-slate-950/30 p-6 transition-all duration-500 hover:-translate-y-1 cursor-pointer ${
                  isCurrentlyPlaying 
                    ? 'border-rose-500 bg-[#120610]/40 shadow-lg shadow-rose-950/15' 
                    : 'border-purple-950/60 hover:border-rose-500/30 hover:bg-[#09060f]/60'
                }`}
              >
                {/* Outer Glow Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${isCurrentlyPlaying ? 'opacity-100' : ''}`} />

                {/* Header/Info */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-rose-400/80 font-bold uppercase tracking-wider">{label}</span>
                  {isCurrentlyPlaying ? (
                    <span className="text-[9px] font-mono text-rose-400 bg-rose-950/30 px-2 py-0.5 border border-rose-500/40 rounded animate-pulse">NOW PLAYING</span>
                  ) : (
                    <span className="text-[9px] font-mono text-slate-600 bg-slate-900 px-2 py-0.5 border border-slate-800 rounded">YOUTUBE_FEED</span>
                  )}
                </div>

                {/* Concept Art Block - Aspect Ratio Responsive */}
                <div className={`relative ${aspect} w-full bg-[#030307] border border-purple-950/30 rounded-xl overflow-hidden mb-5 flex flex-col justify-between p-4 group-hover:border-rose-500/20 transition-all duration-500 ${isCurrentlyPlaying ? 'border-rose-500/40' : ''}`}>
                  {/* Stock Image or YouTube Thumbnail */}
                  <img 
                    src={image} 
                    alt={title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35 pointer-events-none" />

                  {/* Visual placeholder details */}
                  <div className="relative z-10 flex justify-between items-start opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-[8px] font-mono text-rose-500 uppercase tracking-widest">CAM_A // INT</div>
                    <div className="text-[8px] font-mono text-slate-500">1:2.39 ANAMORPHIC</div>
                  </div>

                  {/* Center Aspect Ratio Indicator Crosshair */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-all duration-500">
                    <div className="w-6 h-6 border-t border-b border-l border-r border-rose-500/80 rounded-full" />
                    <div className="absolute w-8 h-px bg-rose-500" />
                    <div className="absolute h-8 w-px bg-rose-500" />
                  </div>

                  <div className="relative z-10 flex justify-between items-end opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-[8px] font-mono text-slate-600">HISTOGRAM_OK</div>
                    <div className="text-[8px] font-mono text-rose-500">LUT_PROT_HORROR</div>
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-rose-400 transition-colors duration-300 line-clamp-1">
                  {title}
                </h4>

                {/* Prompt Block */}
                <div className="bg-[#030307] border border-purple-950/60 p-3 rounded-lg font-mono text-[10px] text-slate-500 leading-relaxed max-h-[70px] overflow-hidden group-hover:text-slate-300 group-hover:border-rose-950 transition-colors duration-300">
                  {promptText}
                </div>

              </div>
            );
          })}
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
