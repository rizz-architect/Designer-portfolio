import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hls from 'hls.js'

gsap.registerPlugin(ScrollTrigger)

// --- Image Assets (from original app) ---
const posterDesigns = [
  '/images/Social Media Design/Artboard 1.png',
  '/images/Social Media Design/Vizhi Veekura2.png',
  '/images/Social Media Design/ajith colr grade.png',
  '/images/Social Media Design/barc vs rm 2.jpg',
  '/images/Social Media Design/charles.png',
  '/images/Social Media Design/firangpani.png',
  '/images/Social Media Design/lamine yamal.jpg',
  '/images/Social Media Design/messi india 3.jpg',
  '/images/Social Media Design/paal dabba final.jpg'
]

const socialMediaDesigns = [
  '/images/Social Media Design/sai albumpost.jpg',
  '/images/Social Media Design/sprite.jpg',
  '/images/Social Media Design/paperboat final.png',
  '/images/Social Media Design/tuf.jpg'
]

const horizontalLayouts = [
  '/images/Blogs/Syngrid/syngrid-infographic-poster.jpg',
  '/images/Blogs/Syngrid/syngrid blog 4.3 copy.webp',
  '/images/Blogs/Syngrid/syngrid blog 6.3 copy.webp',
  '/images/Blogs/Syngrid/syngrid blog copy (1).webp',
  '/images/Blogs/Mak Logistics/mak blog 11.5 copy.webp',
  '/images/Blogs/Mak Logistics/mak blog 18.2 blog 2 copy.webp',
  '/images/Blogs/Mak Logistics/mak-blog-18 (2).jpg',
  '/images/Blogs/Mak Logistics/mak blog 2.3 2 copy.webp'
]

const brandingImages = [
  '/images/Brand Design/Natoma Cleaning Company/687838093_17975878011042322_1590309337650273754_n.jpg',
  '/images/Brand Design/Natoma Cleaning Company/690993784_17976167178042322_1504832319170355888_n.jpg',
  '/images/Brand Design/Natoma Cleaning Company/natoma-blog-6.jpg',
  '/images/Brand Design/Natoma Cleaning Company/natoma-poster-16 (3).jpg',
  '/images/Brand Design/Natoma Cleaning Company/natoma-poster-17.jpg',
  '/images/Brand Design/Natoma Cleaning Company/natoma-poster-293.jpg',
  '/images/Brand Design/syngrid poster5.jpg',
  '/images/Brand Design/syngrid-poster2 (1).png'
]

// --- Simple Masonry Grid Component for portfolio display ---
interface MasonryGridProps {
  images: string[]
  onClickImage: (src: string) => void
}

function MasonryGrid({ images, onClickImage }: MasonryGridProps) {
  return (
    <div className="columns-2 md:columns-3 gap-6 [column-fill:_balance] w-full">
      {images.map((src) => (
        <div
          key={src}
          onClick={() => onClickImage(src)}
          className="break-inside-avoid mb-6 group relative bg-[#141414] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-white/30 transition-all"
        >
          <img 
            src={src} 
            alt="Design Portfolio Item" 
            className="w-full h-auto block group-hover:scale-102 transition-transform duration-350"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-[10px] text-white/80 uppercase tracking-widest font-bold">Zoom In ↗</span>
          </div>
        </div>
      ))}
    </div>
  )
}

// --- Main App Component ---
export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0)

  const roles = ["Creative Designer", "Brand Strategist", "Motion Designer", "Visual Artist"]
  const videoRef = useRef<HTMLVideoElement>(null)
  const footerVideoRef = useRef<HTMLVideoElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)
  const pinContentRef = useRef<HTMLDivElement>(null)

  // Scroll listener for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Role Cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIdx((prev) => (prev + 1) % roles.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Setup HLS Videos
  const initHls = (videoElement: HTMLVideoElement | null) => {
    if (!videoElement) return
    const hlsUrl = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(hlsUrl)
      hls.attachMedia(videoElement)
    } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
      videoElement.src = hlsUrl
    }
  }

  useEffect(() => {
    initHls(videoRef.current)
    initHls(footerVideoRef.current)
  }, [])

  // GSAP Entrance Animations for Hero
  useEffect(() => {
    const tl = gsap.timeline()
    tl.to(".name-reveal", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out"
    })
    tl.to(".blur-in", {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      duration: 1.0,
      stagger: 0.15,
      ease: "power3.out"
    }, "-=0.8")

    // Footer Marquee ScrollTrigger
    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 25,
        repeat: -1
      })
    }

    // Parallax Galleries Setup (GSAP ScrollTrigger)
    if (parallaxRef.current && pinContentRef.current) {
      ScrollTrigger.create({
        trigger: parallaxRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: pinContentRef.current,
        pinSpacing: true
      })

      // Parallax columns scroll rate (one goes up, one goes down)
      gsap.fromTo(".para-col-left", 
        { y: "20vh" },
        { 
          y: "-20vh", 
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2
          }
        }
      )

      gsap.fromTo(".para-col-right", 
        { y: "-20vh" },
        { 
          y: "20vh", 
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2
          }
        }
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }





  // Stats (Using correct client data from resume)
  const stats = [
    { val: "B.E. EEE", label: "Electrical & Electronics Engineer Graduate (2022-2026)" },
    { val: "2+", label: "Corporate Agencies (Syngrid Tech & Ultimate Reach)" },
    { val: "100%", label: "Proficiency in Adobe Photoshop, Illustrator & Figma" }
  ]

  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f5] min-h-screen relative font-body selection:bg-white/10 selection:text-white">
      
      {/* --- NAVBAR --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 transition-all duration-300`}>
        <div className={`inline-flex items-center rounded-full border border-white/10 bg-[#141414]/80 backdrop-blur-md px-3 py-1.5 transition-all duration-300 ${scrolled ? 'shadow-lg shadow-black/40 scale-[0.98]' : ''}`}>
          {/* Logo Circle */}
          <div 
            onClick={() => scrollToSection('home')}
            className="group relative w-8 h-8 rounded-full flex items-center justify-center cursor-pointer overflow-hidden transition-transform active:scale-95"
          >
            <div className="absolute inset-0 accent-gradient rounded-full transition-transform duration-500 group-hover:rotate-180" />
            <div className="absolute inset-[2px] bg-[#0a0a0a] rounded-full flex items-center justify-center">
              <span className="font-display italic text-[11px] font-bold text-white tracking-widest">SR</span>
            </div>
          </div>

          {/* Mobile Hidden Divider */}
          <div className="w-px h-4 bg-white/10 mx-2 hidden sm:block" />

          {/* Navigation Links */}
          <div className="flex gap-1 text-[11px] sm:text-xs">
            <button onClick={() => scrollToSection('home')} className="px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all">Home</button>
            <button onClick={() => scrollToSection('about')} className="px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all">About</button>
            <button onClick={() => scrollToSection('skills')} className="px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all">Skills</button>
            <button onClick={() => scrollToSection('poster-designs')} className="px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all">Work</button>
            <button onClick={() => scrollToSection('explorations')} className="px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition-all">Featured</button>
          </div>

          <div className="w-px h-4 bg-white/10 mx-2" />

          {/* Say Hi Button with outline hover */}
          <button 
            onClick={() => scrollToSection('contact')}
            className="relative group text-[11px] sm:text-xs text-white px-3 py-1.5 rounded-full bg-white/5 border border-white/10 overflow-hidden active:scale-95 transition-transform"
          >
            <div className="absolute inset-0 bg-[#f5f5f5] text-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            <span className="relative z-10 group-hover:text-[#0a0a0a] flex items-center gap-1">Say Hi ↗</span>
          </button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        {/* Background HLS Video */}
        <div className="absolute inset-0 z-0">
          <video 
            ref={videoRef}
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-35"
          />
          <div className="absolute inset-0 bg-black/40 z-1" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent z-1" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <span className="blur-in opacity-0 inline-block text-[10px] md:text-xs text-white/50 uppercase tracking-[0.4em] mb-4">
            // DESIGN PORTFOLIO '26
          </span>
          
          <h1 className="name-reveal opacity-0 translate-y-8 text-6xl md:text-8xl lg:text-[7rem] font-display italic leading-[0.9] tracking-tight text-white mb-6">
            Siddhu R.S
          </h1>

          <div className="blur-in opacity-0 h-8 mb-6 flex items-center justify-center">
            <span className="text-sm md:text-base text-white/70">
              A{' '}
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRoleIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="font-display italic text-white font-semibold underline decoration-[#89AACC] underline-offset-4"
                >
                  {roles[currentRoleIdx]}
                </motion.span>
              </AnimatePresence>{' '}
              crafting premium brand assets in India.
            </span>
          </div>

          <p className="blur-in opacity-0 text-xs md:text-sm text-white/50 max-w-md mb-10 leading-relaxed">
            Designing seamless digital experiences by focusing on the typography, layout dynamics, and micro-interactions which bring interfaces and brands to life.
          </p>

          <div className="blur-in opacity-0 flex gap-4">
            <button 
              onClick={() => scrollToSection('work')}
              className="px-6 py-3 rounded-full text-xs font-semibold bg-[#f5f5f5] text-[#0a0a0a] border border-transparent hover:bg-transparent hover:text-white hover:border-white/20 transition-all hover:scale-105"
            >
              See Works
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 rounded-full text-xs font-semibold bg-transparent text-white border border-white/10 hover:border-white/40 transition-all hover:scale-105"
            >
              Reach out...
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="text-[9px] text-white/40 tracking-[0.3em] font-semibold">SCROLL</span>
          <div className="w-[1px] h-8 bg-white/10 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1/2 accent-gradient animate-scroll-down" />
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-20 md:py-28 px-6 border-b border-white/5 bg-[#0b0b0b]">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Text block */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-white/20" />
              <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">About Me</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-6 leading-none">
              HI, I'M <span className="text-accent-gradient">SIDDHU</span>
            </h2>

            <p className="text-sm md:text-base text-white/70 leading-relaxed mb-6">
              Creative and detail-oriented Graphic Designer with hands-on freelance experience and a strong academic foundation in Electrical and Electronics Engineering. Proficient in Adobe tools, branding, and Design principles.
            </p>
            <p className="text-sm md:text-base text-white/50 leading-relaxed">
              Passionate about visual storytelling, user-centered design, and exploring new creative challenges. Seeking to apply my skills in a professional and collaborative environment.
            </p>
          </div>

          {/* Client Image Wrapper */}
          <div className="w-[320px] md:w-[380px] shrink-0">
            <div className="aspect-[3/4] w-full bg-[#141414] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-scroll-down relative" style={{ animationDuration: '6s', animationName: 'floatProfile', animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out' }}>
              <img 
                src="/images/me.png" 
                alt="Siddhu Profile" 
                className="w-full h-full object-cover object-[center_10%]"
              />
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes floatProfile {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
          }
        `}} />
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-20 md:py-28 px-6 border-b border-white/5 bg-[#0a0a0a]">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Expertise</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-16 leading-none">
            SKILLS & <span className="text-accent-gradient">ABILITIES</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Col 1: Creative Skills */}
            <div className="bg-[#141414]/40 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
              <h3 className="text-lg font-display italic text-[#89AACC] mb-6 font-semibold">// Creative Skills</h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Graphic Design
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Typography & Color Theory
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Photo Manipulation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Sports Design
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Video Editing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> UI / UX
                </li>
              </ul>
            </div>

            {/* Col 2: Software & Tools (Icon Grid with Hover effects) */}
            <div className="bg-[#141414]/40 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
              <h3 className="text-lg font-display italic text-[#89AACC] mb-6 font-semibold">// Tools & Software</h3>
              
              <div className="flex flex-col gap-3">
                {/* Photoshop */}
                <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-[#31A8FF]/40 hover:bg-[#31A8FF]/5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-default group">
                  <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">Adobe Photoshop</span>
                  <svg className="w-8 h-8 rounded-md overflow-hidden shrink-0" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="4" fill="#001C3A" stroke="#31A8FF" strokeWidth="1.5"/>
                    <text x="5" y="17" fill="#31A8FF" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Ps</text>
                  </svg>
                </div>

                {/* Illustrator */}
                <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-[#FF9A00]/40 hover:bg-[#FF9A00]/5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-default group">
                  <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">Adobe Illustrator</span>
                  <svg className="w-8 h-8 rounded-md overflow-hidden shrink-0" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="4" fill="#261300" stroke="#FF9A00" strokeWidth="1.5"/>
                    <text x="5" y="17" fill="#FF9A00" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Ai</text>
                  </svg>
                </div>

                {/* Figma */}
                <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-[#a259ff]/40 hover:bg-[#a259ff]/5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-default group">
                  <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">Figma</span>
                  <svg className="w-8 h-8 shrink-0" viewBox="0 0 36 36">
                    <path fill="#F24E1E" d="M12 6a6 6 0 0 1 6 6v6h-6a6 6 0 1 1 0-12z"/>
                    <path fill="#A259FF" d="M6 18a6 6 0 0 1 6-6h6v6h-6a6 6 0 0 1-6-6z"/>
                    <path fill="#1ABC9C" d="M6 30a6 6 0 0 1 6-6h6v6a6 6 0 0 1-6 6a6 6 0 0 1-6-6z"/>
                    <path fill="#0ACF83" d="M18 18a6 6 0 0 1 6-6h6v6h-6a6 6 0 0 1-6-6z"/>
                    <path fill="#18A0FB" d="M18 30a6 6 0 0 1 6-6v6a6 6 0 0 1-6 6a6 6 0 0 1-6-6z"/>
                  </svg>
                </div>

                {/* Premiere Pro */}
                <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-xl hover:border-[#EA77FF]/40 hover:bg-[#EA77FF]/5 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-default group">
                  <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">Premiere Pro (Video Editing)</span>
                  <svg className="w-8 h-8 rounded-md overflow-hidden shrink-0" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="4" fill="#1A002C" stroke="#EA77FF" strokeWidth="1.5"/>
                    <text x="6" y="17" fill="#EA77FF" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Pr</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Col 3: Certifications */}
            <div className="bg-[#141414]/40 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
              <h3 className="text-lg font-display italic text-[#89AACC] mb-6 font-semibold">// Certifications</h3>
              <ul className="flex flex-col gap-3 text-xs md:text-sm text-white/70">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Basics of Adobe Photoshop
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Basics of Figma
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Introduction to Graphic Design (Photoshop)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC]" /> Introduction to Digital Marketing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>



      {/* --- SEPARATE PORTFOLIO SECTIONS --- */}
      
      {/* 1. POSTER DESIGNS */}
      <section id="poster-designs" className="py-16 md:py-24 px-6 border-b border-white/5 bg-[#0c0c0c]/30">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Posters</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display italic text-white mb-10">POSTER DESIGNS</h2>
          <MasonryGrid images={posterDesigns} onClickImage={setSelectedImage} />
        </div>
      </section>

      {/* 2. SOCIAL MEDIA DESIGN */}
      <section id="social-designs" className="py-16 md:py-24 px-6 border-b border-white/5">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Social Media</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display italic text-white mb-10">SOCIAL MEDIA DESIGN</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {socialMediaDesigns.map((src) => (
              <div
                key={src}
                onClick={() => setSelectedImage(src)}
                className="group relative bg-[#141414] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-white/30 transition-all"
              >
                <img 
                  src={src} 
                  alt="Social Media Design" 
                  className="w-full h-auto block group-hover:scale-102 transition-transform duration-350"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] text-white/80 uppercase tracking-widest font-bold">Zoom In ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BLOG DESIGN */}
      <section id="blog-designs" className="py-16 md:py-24 px-6 border-b border-white/5 bg-[#0c0c0c]/30">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Blogs</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display italic text-white mb-10">BLOG DESIGN</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {horizontalLayouts.map((src) => (
              <div
                key={src}
                onClick={() => setSelectedImage(src)}
                className="group relative bg-[#141414] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-white/30 transition-all"
              >
                <img 
                  src={src} 
                  alt="Blog Design Item" 
                  className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-350"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] text-white/80 uppercase tracking-widest font-bold">Zoom In ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND DESIGN */}
      <section id="brand-designs" className="py-16 md:py-24 px-6 border-b border-white/5">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Branding</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display italic text-white mb-10">BRAND DESIGN</h2>
          <MasonryGrid images={brandingImages} onClickImage={setSelectedImage} />
        </div>
      </section>



      {/* --- PARALLAX EXPLORATIONS GALLERY --- */}
      <section id="explorations" ref={parallaxRef} className="relative min-h-[220vh] w-full bg-[#050505]">
        
        <div ref={pinContentRef} className="h-screen w-full flex flex-col justify-start items-center overflow-hidden relative pt-32">
          
          <div className="text-center p-6 z-10 pointer-events-none select-none flex flex-col items-center">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.4em] mb-4">// SELECTED WORK</span>
            <h2 className="text-4xl md:text-6xl font-display italic text-white/90 mb-4">Featured designs</h2>
            <p className="text-xs text-white/40 max-w-sm mx-auto">
              A curated showcase of prominent graphic design projects, bold typography, and expressive layout concepts.
            </p>
          </div>

          <div className="absolute inset-0 w-full h-full flex justify-center items-end pb-12 px-4 md:px-10 z-0 pt-96">
            <div className="max-w-[1200px] w-full grid grid-cols-2 gap-10 md:gap-32">
              
              <div className="para-col-left flex flex-col gap-10 md:gap-20">
                {posterDesigns.slice(0, 3).map((src, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedImage(src)}
                    className="group relative aspect-square max-w-[340px] w-full bg-[#141414] border border-white/10 rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-transform hover:scale-[1.02] hover:-rotate-1"
                  >
                    <img src={src} alt="Exploration Item" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs text-white tracking-widest font-semibold">VIEW ↗</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="para-col-right flex flex-col gap-10 md:gap-20 pt-20">
                {posterDesigns.slice(3, 6).map((src, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedImage(src)}
                    className="group relative aspect-square max-w-[340px] w-full bg-[#141414] border border-white/10 rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-transform hover:scale-[1.02] hover:rotate-1"
                  >
                    <img src={src} alt="Exploration Item" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-xs text-white tracking-widest font-semibold">VIEW ↗</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-20 md:py-28 px-6 border-b border-white/5">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center md:items-start text-center md:text-left gap-2"
              >
                <h3 className="text-5xl md:text-6xl font-display text-white/90">{stat.val}</h3>
                <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT / FOOTER WITH BRIEF FORM --- */}
      <section id="contact" className="relative pt-24 pb-12 overflow-hidden bg-black border-t border-white/10 flex flex-col justify-between items-center text-center">
        {/* Background HLS Video */}
        <div className="absolute inset-0 z-0">
          <video 
            ref={footerVideoRef}
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-25 scale-y-[-1]"
          />
          <div className="absolute inset-0 bg-black/70 z-1" />
        </div>

        {/* Form Content Container */}
        <div className="relative z-10 px-4 w-full max-w-xl mx-auto mb-16 text-left">
          <div className="text-center mb-8">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.4em] mb-3 inline-block">// START A BRIEF</span>
            <h2 className="text-4xl md:text-5xl font-display italic text-white">Let's make something great together.</h2>
          </div>

          {/* Form Brief card style */}
          <form 
            className="flex flex-col gap-6 bg-[#141414]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-md" 
            onSubmit={async (e) => {
              e.preventDefault()
              const form = e.target as HTMLFormElement
              const btn = form.querySelector('.contact-submit-btn') as HTMLButtonElement
              const origText = btn.textContent
              btn.textContent = 'SENDING...'
              btn.disabled = true
              try {
                const response = await fetch("https://formspree.io/f/xbjnqjpj", {
                  method: "POST",
                  body: new FormData(form),
                  headers: { 'Accept': 'application/json' }
                })
                if (response.ok) {
                  btn.textContent = 'SENT ✓'
                  form.reset()
                  setTimeout(() => { btn.textContent = origText; btn.disabled = false }, 3000)
                } else {
                  btn.textContent = 'ERROR — RETRY'
                  setTimeout(() => { btn.textContent = origText; btn.disabled = false }, 3000)
                }
              } catch {
                btn.textContent = 'ERROR — RETRY'
                setTimeout(() => { btn.textContent = origText; btn.disabled = false }, 3000)
              }
            }}
          >
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-white/60 font-semibold">Your Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="What's your name?" 
                required 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-white/60 font-semibold">Your Email</label>
              <input 
                type="email" 
                name="email" 
                placeholder="What's your email?" 
                required 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-white/60 font-semibold">Your Message / Project Details</label>
              <textarea 
                name="message" 
                placeholder="What do you want to design?" 
                rows={4} 
                required 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all resize-none"
              />
            </div>
            <button 
              type="submit" 
              className="contact-submit-btn w-full py-3 rounded-lg bg-[#f5f5f5] text-[#0a0a0a] font-bold text-xs uppercase tracking-widest active:scale-[0.99] transition-transform hover:bg-[#eaeaea]"
            >
              SEND BRIEF
            </button>
          </form>
        </div>

        {/* GSAP Continuous Scroll Marquee */}
        <div className="w-full overflow-hidden border-y border-white/5 py-4 my-8 relative z-10 select-none">
          <div ref={marqueeRef} className="flex whitespace-nowrap text-3xl md:text-5xl font-display italic text-white/10 uppercase tracking-widest">
            <span>BUILDING THE FUTURE • DIGITAL CRAFT • VISUAL STORYTELLING • TYPE & GRID • </span>
            <span>BUILDING THE FUTURE • DIGITAL CRAFT • VISUAL STORYTELLING • TYPE & GRID • </span>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="relative z-10 max-w-[1100px] w-full px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-white/40 text-[11px] uppercase tracking-wider mt-8">
          
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for projects</span>
          </div>

          <div className="flex gap-4">
            <a href="https://behance.net/rssiddhu" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Behance</a>
            <a href="https://www.linkedin.com/in/siddhurs16/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:rssiddhu1605@gmail.com" className="hover:text-white transition-colors">Email</a>
          </div>

          <div>
            <span>© 2026 Siddhu R.S. All Rights Reserved.</span>
          </div>
        </div>
      </section>

      {/* --- LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[1000] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white text-lg bg-white/10 w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
            >
              ✕
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10" 
              alt="Closeup preview" 
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
