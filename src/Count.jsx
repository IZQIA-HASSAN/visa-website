import React, { useEffect, useRef, useState } from 'react'

const useCounter = (target, duration = 2200, started = false) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    const numeric = parseInt(target.replace(/\D/g, ''))
    let startTime = null
    let frame

    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutExpo(progress)
      setCount(Math.floor(eased * numeric))
      if (progress < 1) frame = requestAnimationFrame(animate)
      else setCount(numeric)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [started, target, duration])

  const suffix = target.replace(/[0-9]/g, '')
  return `${count}${suffix}`
}

const stats = [
  {
    value: '1500+',
    label: 'Clients Served',
    desc: 'Individuals & families guided through the visa process',
    
  },
  {
    value: '99%',
    label: 'Success Rate',
    desc: 'Visa approvals across all destination countries',
    
  },
  {
    value: '72hrs',
    label: 'Avg. Approval Time',
    desc: 'Fast-track application processing for urgent cases',
    
  },
]

const StatCard = ({ value, label, desc, icon, started, index }) => {
  const display = useCounter(value, 2000 + index * 200, started)

  return (
    <div
      className="flex flex-col items-center text-center px-8 py-10 relative group"
      style={{
        opacity: started ? 1 : 0,
        transform: started ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
      }}
    >
      {/* Vertical divider (between cards, not after last) */}
      {index < stats.length - 1 && (
        <div
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px"
          style={{ height: '60%', background: 'linear-gradient(to bottom, transparent, #bfdbfe, transparent)' }}
        />
      )}

      {/* Icon bubble */}
      {/* <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: 'linear-gradient(135deg,#dbeafe,#eff6ff)', boxShadow: '0 4px 16px rgba(37,99,235,0.12)' }}
      >
        {icon}
      </div> */}

      {/* Animated number */}
      <div
        className="text-5xl font-black mb-2 tabular-nums"
        style={{
          fontFamily: "'Georgia', serif",
          background: 'linear-gradient(135deg,#1e3a8a,#2563eb)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-1px',
        }}
      >
        {display}
      </div>

      {/* Label */}
      <p className="text-xs tracking-[0.25em] uppercase font-bold mb-3" style={{ color: '#1d4ed8' }}>
        {label}
      </p>

      {/* Accent line */}
      <div
        className="w-8 h-[2px] rounded-full mb-3 transition-all duration-300 group-hover:w-16"
        style={{ background: '#fbbf24' }}
      />

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: '#64748b', maxWidth: '200px' }}>
        {desc}
      </p>
    </div>
  )
}

const Count = () => {
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden bg-white py-20 px-6">

      {/* Soft blue background blob */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(219,234,254,0.45) 0%, transparent 70%)',
        }}
      />

      {/* Section header */}
      <div
        className="text-center mb-14 relative z-10"
        style={{
          opacity: started ? 1 : 0,
          transform: started ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <p className="text-[11px] tracking-[0.35em] uppercase font-bold mb-2" style={{ color: '#2563eb' }}>
          By the Numbers
        </p>
        <h2 className="text-3xl font-bold" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
          Trusted by Thousands
        </h2>
        <div className="mt-3 mx-auto rounded-full" style={{ width: 48, height: 3, background: '#2563eb' }} />
      </div>

      {/* Cards row */}
      <div
        className="relative z-10 max-w-4xl mx-auto rounded-3xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0"
        style={{
          background: '#ffffff',
          border: '1.5px solid #dbeafe',
          boxShadow: '0 12px 48px rgba(37,99,235,0.08)',
        }}
      >
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} index={i} started={started} />
        ))}
      </div>

      {/* Bottom tagline */}
      <div
        className="text-center mt-10 relative z-10"
        style={{
          opacity: started ? 1 : 0,
          transition: 'opacity 0.8s ease 0.6s',
        }}
      >
        <p className="text-sm" style={{ color: '#94a3b8' }}>
          Numbers that speak for themselves — and a team that speaks for you.
        </p>
      </div>
    </section>
  )
}

export default Count