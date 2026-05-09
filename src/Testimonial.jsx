import React, { useState, useEffect, useRef } from 'react'

const testimonials = [
  {
    name: 'Ahmed Raza',
    location: 'Islamabad → Germany',
    flag: '🇩🇪',
    visa: 'Work Visa',
    rating: 5,
    text: 'Malik & Co. handled everything from start to finish. My German work visa was approved in record time. Professional, transparent, and genuinely caring team. I cannot recommend them enough!',
    initials: 'AR',
    color: '#1d4ed8',
  },
  {
    name: 'Sana Mirza',
    location: 'Lahore → United Kingdom',
    flag: '🇬🇧',
    visa: 'Student Visa',
    rating: 5,
    text: 'I was nervous about my UK student visa but the team at Malik & Co. guided me through every document and requirement. Got my visa approved on the first attempt. Life-changing experience!',
    initials: 'SM',
    color: '#1e3a8a',
  },
  {
    name: 'Usman Tariq',
    location: 'Karachi → Canada',
    flag: '🇨🇦',
    visa: 'Express Entry PR',
    rating: 5,
    text: 'The Express Entry process seemed impossible until I found Malik & Co. They knew exactly what documents were needed and kept me updated every step of the way. Now I am a Canadian PR holder!',
    initials: 'UT',
    color: '#1d4ed8',
  },
  {
    name: 'Fatima Noor',
    location: 'Rawalpindi → Italy',
    flag: '🇮🇹',
    visa: 'Schengen Visa',
    rating: 5,
    text: 'Got my Schengen visa for Italy within 2 weeks through Malik & Co. The entire process was smooth and stress-free. Highly professional staff who truly care about their clients.',
    initials: 'FN',
    color: '#1e3a8a',
  },
  {
    name: 'Bilal Hassan',
    location: 'Islamabad → USA',
    flag: '🇺🇸',
    visa: 'Tourist Visa',
    rating: 5,
    text: 'After two failed attempts on my own, Malik & Co. helped me get my US tourist visa approved. Their knowledge of the process is unmatched. Worth every penny and more.',
    initials: 'BH',
    color: '#1d4ed8',
  },
  {
    name: 'Zara Khalid',
    location: 'Multan → Australia',
    flag: '🇦🇺',
    visa: 'Working Holiday',
    rating: 5,
    text: 'Absolutely fantastic service! Malik & Co. made the Australian working holiday visa process so simple. The team is responsive, knowledgeable, and always available to answer questions.',
    initials: 'ZK',
    color: '#1e3a8a',
  },
]

const StarRating = ({ count }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
)

const TestimonialCard = ({ name, location, flag, visa, rating, text, initials, color, active }) => (
    <section id='testimonials'>
  <div
    className="flex flex-col h-full rounded-2xl p-6 transition-all duration-500"
    style={{
      background: '#fff',
      border: active ? '2px solid #2563eb' : '1.5px solid #dbeafe',
      boxShadow: active
        ? '0 16px 48px rgba(37,99,235,0.18)'
        : '0 4px 16px rgba(30,58,138,0.07)',
      transform: active ? 'translateY(-6px)' : 'translateY(0)',
    }}
  >
    {/* Quote mark */}
    <div className="text-5xl font-black leading-none mb-3 select-none"
         style={{ color: '#dbeafe', fontFamily: "'Georgia', serif", lineHeight: 1 }}>
      "
    </div>

    {/* Text */}
    <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: '#475569' }}>
      {text}
    </p>

    {/* Rating */}
    <StarRating count={rating} />

    {/* Divider */}
    <div className="my-4 h-px" style={{ background: '#eff6ff' }} />

    {/* Author row */}
    <div className="flex items-center gap-3">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
           style={{ background: `linear-gradient(135deg, ${color}, #60a5fa)` }}>
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm truncate" style={{ color: '#1e3a8a' }}>{name}</p>
        <p className="text-[11px] truncate" style={{ color: '#94a3b8' }}>{location} {flag}</p>
      </div>
      {/* Visa badge */}
      <span className="text-[10px] font-bold tracking-wide px-2 py-1 rounded-full shrink-0"
            style={{ background: '#eff6ff', color: '#1d4ed8' }}>
        {visa}
      </span>
    </div>
  </div>
  </section>
)

const Testimonial = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused]   = useState(false)
  const timerRef = useRef(null)

  const total   = testimonials.length
  const visible = 3
  const maxIndex = total - visible

  useEffect(() => {
    if (paused) return
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev >= maxIndex ? 0 : prev + 1))
    }, 3500)
    return () => clearInterval(timerRef.current)
  }, [paused, maxIndex])

  const goTo = (i) => {
    setCurrent(i)
    setPaused(true)
    clearInterval(timerRef.current)
    setTimeout(() => setPaused(false), 6000)
  }

  const prev = () => goTo(current === 0 ? maxIndex : current - 1)
  const next = () => goTo(current >= maxIndex ? 0 : current + 1)

  return (
    <section className="bg-white py-20 px-6 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(219,234,254,0.55) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-14 relative z-10 max-w-2xl mx-auto">
        <p className="text-[11px] tracking-[0.35em] uppercase font-bold mb-3" style={{ color: '#2563eb' }}>
          Client Stories
        </p>
        <h2 className="text-4xl font-bold mb-4" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
          What Our Clients Say
        </h2>
        <div className="mx-auto rounded-full mb-5" style={{ width: 48, height: 3, background: '#2563eb' }} />
        <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
          Real stories from real clients who trusted Malik & Co. with their immigration journey.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Cards viewport */}
        <div className="overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{ transform: `translateX(calc(-${current} * (100% / ${visible} + (20px / ${visible}))))` }}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="shrink-0 flex flex-col"
                   style={{ width: `calc(100% / ${visible} - ${(visible - 1) * 20 / visible}px)` }}>
                <TestimonialCard {...t} active={i === current + 1} />
              </div>
            ))}
          </div>
        </div>

        {/* Nav arrows */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ border: '1.5px solid #bfdbfe', background: '#fff', color: '#1d4ed8' }}
          >
            ←
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width:  current === i ? '24px' : '8px',
                  height: '8px',
                  background: current === i ? '#2563eb' : '#bfdbfe',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ border: '1.5px solid #bfdbfe', background: '#fff', color: '#1d4ed8' }}
          >
            →
          </button>
        </div>
      </div>

     
    </section>
  )
}

export default Testimonial