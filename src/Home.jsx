import React, { useState, useEffect, useRef } from 'react'
import background from "./assets/background.jpeg"
import background2 from "./assets/background2.jpg"
import airport from "./assets/airport.jpg"
import meeting from "./assets/meeting.jpg"

const slides = [
  {
    image: background,
    position: 'center top',
    subtitle: "Immediate and Effective Immigration Solutions",
    title: (
      <>
        Your Trusted Partner for <br />
        <span>Seamless Global Travel.</span>
      </>
    ),
    tag: "Trusted Immigration Process",
    cta: "Get Started",
  },
  {
    image: background2,
    position: 'center center',
    subtitle: "Expert Guidance at Every Step",
    title: (
      <>
        Navigate Borders with <br />
        <span>Confidence & Clarity.</span>
      </>
    ),
    tag: "Fast & Reliable Visa Processing",
    cta: "Book a Consultation",
  },
  {
    image: airport,
    position: 'center center',
    subtitle: "Your Journey Starts Here",
    title: (
      <>
        World-Class Airports, <br />
        <span>Hassle-Free Departures.</span>
      </>
    ),
    tag: "Smooth Airport Experience",
    cta: "Plan Your Trip",
  },
  {
    image: meeting,
    position: 'center center',
    subtitle: "Professional Consultation Services",
    title: (
      <>
        Expert Advisors <br />
        <span>Ready to Guide You.</span>
      </>
    ),
    tag: "One-on-One Immigration Support",
    cta: "Book a Consultation",
  },
]

const SLIDE_DURATION = 8000
const FADE_DURATION = 800

const Home = () => {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)
  const [fading, setFading] = useState(false)
  const intervalRef = useRef(null)

  const goTo = (index) => {
    if (index === current || fading) return
    setPrev(current)
    setFading(true)
    setTimeout(() => {
      setCurrent(index)
      setPrev(null)
      setFading(false)
    }, FADE_DURATION)
  }

  const goNext = () => goTo((current + 1) % slides.length)
  const goPrev = () => goTo((current - 1 + slides.length) % slides.length)

  useEffect(() => {
    intervalRef.current = setInterval(goNext, SLIDE_DURATION)
    return () => clearInterval(intervalRef.current)
  }, [current, fading])

  const handleCtaClick = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id='home'>
      <div className='relative h-[640px] flex justify-center items-center overflow-hidden'>

        {/* --- Background Layers --- */}
        {slides.map((slide, index) => {
          const isActive = index === current
          const isPrev = index === prev

          return (
            <div
              key={index}
              className='absolute inset-0'
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: slide.position,
                backgroundRepeat: 'no-repeat',
                width: '100%',
                height: '100%',
                zIndex: isActive ? 1 : isPrev ? 2 : 0,
                opacity:
                  isActive && !fading ? 1
                  : isPrev && fading ? 1
                  : isActive && fading ? 0
                  : 0,
                transform: isActive ? 'scale(1.08)' : 'scale(1)',
                transition: `opacity ${FADE_DURATION}ms ease-in-out, transform ${SLIDE_DURATION}ms ease-in-out`,
              }}
            />
          )
        })}

        {/* Dark overlay */}
        <div className='absolute inset-0 bg-black/50 z-10' />

        {/* --- Content --- */}
        <div
          className='relative z-20 flex flex-col items-center gap-8 text-center px-6 max-w-4xl'
          style={{
            opacity: fading ? 0 : 1,
            transform: fading ? 'translateY(12px)' : 'translateY(0)',
            transition: `opacity ${FADE_DURATION * 0.6}ms ease, transform ${FADE_DURATION * 0.6}ms ease`,
          }}
        >
          <p className='text-white/80 text-sm tracking-[0.3em] uppercase font-light'>
            {slides[current].subtitle}
          </p>

          <h1
            className='text-5xl md:text-6xl font-bold leading-tight text-white'
            style={{ fontFamily: "'Georgia', serif", textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
          >
            {slides[current].title}
          </h1>

          <p className='text-white/60 text-xs tracking-[0.4em] uppercase'>
            {slides[current].tag}
          </p>

          <button
            onClick={handleCtaClick}
            className='cta-btn mt-2 px-10 py-4 border border-white text-white text-sm tracking-widest uppercase font-semibold relative overflow-hidden'
          >
            <span className='cta-fill' />
            <span className='relative z-10'>{slides[current].cta}</span>
          </button>
        </div>

        {/* --- Prev Arrow --- */}
        <button
          onClick={goPrev}
          className='arrow-btn absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center border border-white/40 text-white/70 hover:text-white hover:border-white transition-all duration-300 backdrop-blur-sm bg-black/10'
          aria-label="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* --- Next Arrow --- */}
        <button
          onClick={goNext}
          className='arrow-btn absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center border border-white/40 text-white/70 hover:text-white hover:border-white transition-all duration-300 backdrop-blur-sm bg-black/10'
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* --- Slide Indicators --- */}
        <div className='absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3'>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              style={{
                width: current === index ? '32px' : '10px',
                height: '4px',
                borderRadius: '2px',
                backgroundColor: current === index ? 'white' : 'rgba(255,255,255,0.35)',
                transition: 'width 0.4s ease, background-color 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* --- Progress Bar --- */}
        <div className='absolute bottom-0 left-0 right-0 h-[2px] z-30 bg-white/10'>
          <div
            key={current}
            className='h-full bg-white/60'
            style={{ animation: `progress ${SLIDE_DURATION}ms linear forwards` }}
          />
        </div>

        {/* --- Styles --- */}
        <style>{`
          @keyframes progress {
            from { width: 0%; }
            to   { width: 100%; }
          }
          .cta-btn {
            background: transparent;
            cursor: pointer;
          }
          .cta-fill {
            position: absolute;
            inset: 0;
            background: white;
            transform: translateY(100%);
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
            z-index: 0;
          }
          .cta-btn:hover .cta-fill {
            transform: translateY(0%);
          }
          .cta-btn:hover {
            color: black;
          }
          .cta-btn:hover span.relative {
            color: black;
          }
          .cta-btn span.relative {
            transition: color 0.3s ease;
          }
          .arrow-btn:hover {
            background: rgba(255,255,255,0.12);
          }
        `}</style>

      </div>
    </section>
  )
}

export default Home