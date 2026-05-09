import React, { useRef, useState } from 'react'
import video12 from "./assets/video12.mp4"

const About = () => {
  const [muted1, setMuted1]     = useState(true)
  const [muted2, setMuted2]     = useState(true)
  const [playing1, setPlaying1] = useState(true)
  const [playing2, setPlaying2] = useState(true)
  const ref1 = useRef(null)
  const ref2 = useRef(null)

  const togglePlay = (ref, set) => {
    if (ref.current.paused) { ref.current.play(); set(true) }
    else { ref.current.pause(); set(false) }
  }
  const toggleMute = (ref, set) => {
    ref.current.muted = !ref.current.muted
    set(ref.current.muted)
  }

  const videos = [
    { ref: ref1, playing: playing1, muted: muted1, setPlaying: setPlaying1, setMuted: setMuted1,
      title: "Visa Application Process", badge: "Step-by-Step", desc: "A complete walkthrough of how we handle your visa application from start to finish." },
    { ref: ref2, playing: playing2, muted: muted2, setPlaying: setPlaying2, setMuted: setMuted2,
      title: "Immigration Success Stories", badge: "Client Stories", desc: "Real clients share their experience working with Malik & Co. to achieve their travel goals." },
  ]

  const stats = [
    { value: '5,000+', label: 'Visas Processed' },
    { value: '98%',    label: 'Success Rate'    },
    { value: '10+',    label: 'Years Experience' },
    { value: '50+',    label: 'Countries Covered' },
  ]

  return (
    <section id="about" className="bg-white font-sans">

      {/* ── News Ticker ───────────────────────────────────────── */}
      <div className="flex items-stretch overflow-hidden border-b border-blue-100">
        {/* Label */}
        <div className="flex items-center gap-2 px-5 shrink-0 text-white text-[11px] font-bold tracking-[0.2em] uppercase"
             style={{ background: '#1e3a8a', minWidth: '140px' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-200" />
          </span>
          Live Updates
        </div>

        {/* Scrolling text */}
        <div className="flex-1 overflow-hidden py-2.5" style={{ background: '#eff6ff' }}>
          <div className="ticker-tape whitespace-nowrap text-[13px] font-medium" style={{ color: '#1e40af' }}>
            &nbsp;&nbsp;&nbsp;🌍 Get in touch with us for the latest updates on open visas and appointments
            &nbsp;&nbsp;&nbsp;&nbsp;✈️ New visa slots available for Schengen countries — Contact us today
            &nbsp;&nbsp;&nbsp;&nbsp;📋 Express processing available for select destinations
            &nbsp;&nbsp;&nbsp;&nbsp;🌐 New agreements signed with 5 additional embassies
            &nbsp;&nbsp;&nbsp;&nbsp;📞 Call us now: 0333 935 2553 for a free consultation
            &nbsp;&nbsp;&nbsp;&nbsp;🌍 Get in touch with us for the latest updates on open visas and appointments
            &nbsp;&nbsp;&nbsp;&nbsp;✈️ New visa slots available for Schengen countries — Contact us today
            &nbsp;&nbsp;&nbsp;&nbsp;📋 Express processing available for select destinations
            &nbsp;&nbsp;&nbsp;&nbsp;🌐 New agreements signed with 5 additional embassies
            &nbsp;&nbsp;&nbsp;&nbsp;📞 Call us now: 0333 935 2553 for a free consultation
          </div>
        </div>
      </div>

      {/* ── Stats Strip ──────────────────────────────────────── */}
      {/* <div style={{ background: '#1e3a8a' }}>
        <div className="max-w-5xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-[11px] tracking-widest uppercase mt-0.5" style={{ color: '#93c5fd' }}>{label}</p>
            </div>
          ))}
        </div>
      </div> */}

      {/* ── About Intro ──────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-10 flex flex-col md:flex-row gap-10 items-center">
        {/* Text block */}
        <div className="flex-1">
          <p className="text-[11px] tracking-[0.3em] uppercase font-bold mb-3" style={{ color: '#2563eb' }}>
            Who We Are
          </p>
          <h2 className="text-4xl font-bold leading-snug mb-4" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
            Pakistan's Most Trusted<br />
            <span style={{ color: '#2563eb' }}>Immigration Consultants</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-[15px] mb-6">
            Malik & Co. has been guiding individuals and families through complex immigration and visa
            processes for over a decade. Based in F-11 Markaz, Islamabad, we offer expert consultancy
            for Schengen, UK, US, Canada, and many more destinations.
          </p>
          <div className="flex flex-wrap gap-3">
            {['Schengen Visa', 'UK Visa', 'Canada PR', 'US Tourist', 'Work Permits', 'Student Visa'].map(tag => (
              <span key={tag}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide"
                    style={{ background: '#dbeafe', color: '#1e40af' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Decorative card */}
        <div className="shrink-0 w-full md:w-72 rounded-2xl p-6 flex flex-col gap-4"
             style={{ background: 'linear-gradient(135deg,#1e3a8a,#2563eb)', boxShadow: '0 12px 40px rgba(37,99,235,0.25)' }}>
          <p className="text-blue-200 text-[11px] tracking-widest uppercase font-bold">Why Choose Us</p>
          {[
            { icon: '✅', text: 'Certified visa consultants with 10+ years' },
            { icon: '⚡', text: 'Fast-track processing for urgent cases' },
            { icon: '🔒', text: '100% confidential document handling' },
            { icon: '🌍', text: 'Multi-country expertise under one roof' },
            { icon: '📞', text: 'Free initial consultation — always' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-start gap-3">
              <span className="text-base mt-0.5">{icon}</span>
              <p className="text-white text-[13px] leading-snug">{text}</p>
            </div>
          ))}
          <a href="#contact"
             className="mt-2 text-center py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-200 hover:opacity-90 active:scale-95"
             style={{ background: '#fbbf24', color: '#1e3a8a' }}>
            Book Free Consultation
          </a>
        </div>
      </div>

      {/* ── Video Section ─────────────────────────────────────── */}
      <div className="pb-16 px-6" style={{ background: 'linear-gradient(180deg,#ffffff 0%,#eff6ff 100%)' }}>
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-[11px] tracking-[0.3em] uppercase font-bold mb-2" style={{ color: '#2563eb' }}>
              Watch & Learn
            </p>
            <h3 className="text-3xl font-bold" style={{ color: '#1e3a8a', fontFamily: "'Georgia',serif" }}>
              Immigration Insights
            </h3>
            <div className="mt-3 mx-auto rounded-full" style={{ width: 48, height: 3, background: '#2563eb' }} />
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map(({ ref, playing, muted, setPlaying, setMuted, title, badge, desc }, i) => (
              <div key={i} className="group flex flex-col">

                {/* Video wrapper */}
                <div className="relative rounded-2xl overflow-hidden"
                     style={{ border: '1.5px solid #bfdbfe', boxShadow: '0 8px 32px rgba(37,99,235,0.10)' }}>
                  <video ref={ref} src={video12} autoPlay muted loop playsInline
                         className="w-full aspect-video object-cover" />

                  {/* Hover gradient + controls */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4"
                       style={{ background: 'linear-gradient(to top,rgba(30,58,138,0.75) 0%,transparent 55%)' }}>
                    {/* Top-right duration pill */}
                    <div className="self-end text-white text-[10px] font-semibold px-2 py-0.5 rounded-full"
                         style={{ background: 'rgba(0,0,0,0.4)' }}>
                      LIVE
                    </div>
                    {/* Bottom controls */}
                    <div className="flex items-center justify-between">
                      <button onClick={() => togglePlay(ref, setPlaying)}
                              className="flex items-center gap-1.5 text-white text-xs px-3 py-1.5 rounded-full font-semibold transition hover:opacity-80"
                              style={{ background: 'rgba(37,99,235,0.85)', backdropFilter: 'blur(4px)', border: '1px solid rgba(147,197,253,0.3)' }}>
                        {playing ? '⏸ Pause' : '▶ Play'}
                      </button>
                      <button onClick={() => toggleMute(ref, setMuted)}
                              className="flex items-center gap-1.5 text-white text-xs px-3 py-1.5 rounded-full font-semibold transition hover:opacity-80"
                              style={{ background: 'rgba(37,99,235,0.85)', backdropFilter: 'blur(4px)', border: '1px solid rgba(147,197,253,0.3)' }}>
                        {muted ? '🔇 Unmute' : '🔊 Mute'}
                      </button>
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                       style={{ background: '#1d4ed8' }}>
                    {badge}
                  </div>
                </div>

                {/* Caption */}
                <div className="mt-4 px-1 flex-1">
                  <h4 className="font-bold text-base" style={{ color: '#1e3a8a' }}>{title}</h4>
                  <p className="text-[13px] mt-1 leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker { 0% { transform:translateX(0%); } 100% { transform:translateX(-50%); } }
        .ticker-tape { display:inline-block; animation:ticker 32s linear infinite; }
      `}</style>
    </section>
  )
}

export default About