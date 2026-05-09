import React, { useState } from 'react'
import logo from "./assets/logo.jpeg"
import arrow from "./assets/arrow.svg"

const navLinks = [
  { label: 'Home',         id: 'home' },
  { label: 'About',        id: 'about' },
  { label: 'Services',     id: 'services' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact',      id: 'contact' },
  
]

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const Navbar2 = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  const handleNav = (label, id) => {
    setActive(label)
    setOpen(false)
    scrollTo(id)
  }

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-6">

        {/* Logo + Brand */}
        <button onClick={() => handleNav('Home', 'home')} className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            width={52}
            height={52}
            alt="Malik & Co. Logo"
            className="rounded-full border-2 border-blue-900 object-cover shadow-sm"
          />
          <div className="leading-tight">
            <p className="text-blue-900 font-bold text-base tracking-wide">MALIK & CO.</p>
            <p className="text-yellow-500 text-[10px] font-semibold tracking-[3px] uppercase">Visa Consultant</p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ label, id }) => (
            <button
              key={label}
              onClick={() => handleNav(label, id)}
              className={`relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 rounded-md
                ${active === label
                  ? 'text-blue-900 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-yellow-400 after:rounded-full'
                  : 'text-gray-600 hover:text-blue-900 hover:bg-blue-50'
                }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav('Contact', 'contact')}
            className="hidden sm:flex items-center gap-2 bg-blue-900 hover:bg-blue-800 active:scale-95 text-white px-5 py-2.5 rounded-full text-sm font-bold tracking-wide shadow-md transition-all duration-200 whitespace-nowrap"
          >
            Book Appointment
            <img src={arrow} width={14} alt="" className="invert" />
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="lg:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-md hover:bg-blue-50 transition-colors"
          >
            <span className={`block h-0.5 w-5 bg-blue-900 rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-0.5 w-5 bg-blue-900 rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-blue-900 rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 border-t border-gray-100' : 'max-h-0'}`}>
        <nav className="px-6 py-4 flex flex-col gap-1 bg-white">
          {navLinks.map(({ label, id }) => (
            <button
              key={label}
              onClick={() => handleNav(label, id)}
              className={`px-4 py-3 rounded-lg text-sm font-semibold tracking-wide transition-colors duration-150 text-left
                ${active === label
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-900'
                }`}
            >
              {label}
            </button>
          ))}

          <button
            onClick={() => handleNav('Contact', 'contact')}
            className="mt-3 flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-5 py-3 rounded-full text-sm font-bold tracking-wide shadow transition-all duration-200"
          >
            Book Appointment
            <img src={arrow} width={14} alt="" className="invert" />
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar2