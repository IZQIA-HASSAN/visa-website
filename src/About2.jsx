import React, { useEffect, useRef, useState } from 'react'
import pic from "./assets/pic.png"

const useCounter = (target, duration = 1800, started = false) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    const numeric = parseInt(target.replace(/\D/g, ''))
    const steps = 60
    const increment = numeric / steps
    const interval = duration / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= numeric) {
        setCount(numeric)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, interval)
    return () => clearInterval(timer)
  }, [started])

  const suffix = target.replace(/[0-9]/g, '')
  return `${count}${suffix}`
}

const AnimatedStat = ({ value, label, started }) => {
  const display = useCounter(value, 1800, started)
  return (
    <div className='flex flex-col gap-1 border-l-2 border-blue-600 pl-4'>
      <span className='text-2xl font-bold text-blue-700' style={{ fontFamily: "'Georgia', serif" }}>
        {display}
      </span>
      <span className='text-[10px] tracking-[0.25em] uppercase text-gray-400'>
        {label}
      </span>
    </div>
  )
}

const About2 = () => {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className='relative w-full bg-white overflow-hidden py-24 px-6 md:px-20'
    >
      {/* Decorative background watermark */}
      <span
        className='absolute right-6 top-1/2 -translate-y-1/2 text-[200px] font-black leading-none select-none pointer-events-none'
        style={{ color: 'rgba(30,80,180,0.04)', fontFamily: "'Georgia', serif" }}
      >
        CEO
      </span>

      {/* Top accent rule */}
      <div className='flex items-center gap-3 mb-14 justify-center'>
        <div className='w-10 h-[3px] bg-blue-700' />
        <p className='text-xs tracking-[0.35em] uppercase text-blue-700 font-semibold'>
          Meet the Founder
        </p>
        <div className='w-10 h-[3px] bg-blue-700' />
      </div>

      {/* ── Main flex row ── */}
      <div
        className='relative flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto'
        style={{ gap: '15px' }}
      >

        {/* LEFT: Image */}
        <div
          className='relative flex-shrink-0 w-full md:w-[360px]'
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-32px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <div className='absolute border-2 border-blue-200  '
               style={{ inset: '-12px 12px 12px -12px', zIndex: 0 }} />
          <div className='relative overflow-hidden' style={{ zIndex: 1 }}>
            <img
              src={pic}
              alt="CEO Malik"
              className='w-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 mb-5 mr-2'
              style={{ height: '460px', display: 'block' }}
            />
            <div className='absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-50/60 to-transparent' />
          </div>
          <div
            className='absolute -bottom-5 left-24 px-4 py-2 text-xs  tracking-[0.25em] uppercase z-10 bg-blue-700 text-white font-bold'
            style={{ fontFamily: "'Georgia', serif" }}
          >
           The Founder
          </div>
        </div>

        {/* RIGHT: Text */}
        <div
          className='flex flex-col justify-center gap-6 pt-2 flex-1 max-w-xl'
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
          }}
        >
          <h2 className='text-4xl md:text-5xl font-bold text-gray-900 leading-tight'
              style={{ fontFamily: "'Georgia', serif" }}>
            CEO Malik
            <br />
            <span className='text-blue-700 text-2xl font-normal tracking-widest'>& Co.</span>
          </h2>

          <div className='flex items-center gap-3'>
            <div className='w-10 h-[3px] bg-blue-700' />
            <div className='w-2 h-2 rounded-full bg-blue-300' />
          </div>

          <div className='flex flex-col gap-5'>
            <p className='text-gray-600 text-base leading-relaxed'>
              With over a decade of experience guiding individuals, families, and corporations through complex immigration landscapes, Malik and his team have established a reputation built on precision, discretion, and results. Every case is treated with the gravity it deserves.
            </p>
            <p className='text-gray-500 text-sm leading-relaxed'>
              From work visas and residency permits to full citizenship pathways, our firm combines deep legal expertise with a personal commitment to every client's journey — ensuring seamless, stress-free global mobility.
            </p>
          </div>

          {/* Animated stats */}
          <div className='flex gap-8 mt-2 flex-wrap'>
            {[
              { value: '15+', label: 'Years Experience' },
              { value: '4000+', label: 'Cases Resolved' },
              { value: '98%', label: 'Success Rate' },
            ].map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} label={stat.label} started={visible} />
            ))}
          </div>

          <button className='self-start mt-3 px-8 py-3 text-xs tracking-[0.3em] uppercase font-semibold relative overflow-hidden group border-2 border-blue-700 text-blue-700'>
            <span className='absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-blue-700' />
            <span className='relative z-10 group-hover:text-white transition-colors duration-300'>
              Our Story
            </span>
          </button>
        </div>
      </div>

      <div className='w-full h-px bg-blue-100 mt-24' />
    </section>
  )
}

export default About2