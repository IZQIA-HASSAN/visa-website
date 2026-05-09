import React, { useState } from 'react'
import Home from "./assets/home.svg"
import phone from "./assets/phone.svg"
import email from "./assets/email.svg"

const Navbar1 = () => {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="w-full bg-gradient-to-r from-[#0d1b6e] via-[#1a2f8f] to-[#0d1b6e] text-white shadow-md border-b border-blue-800">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-y-2 gap-x-6">

        {/* Address */}
        <div className="flex items-center gap-2.5 min-w-[220px] flex-1">
          <div className="flex-shrink-0 bg-blue-700/50 p-1.5 rounded-md">
            <img src={Home} width={14} alt="" className="invert block" />
          </div>
          <span className="text-[14px] leading-snug text-blue-100 tracking-wide">
            Office No 1 & 2, Fazal Arcade, Hillal Road,{' '}
            <span className="text-white font-semibold">F-11 Markaz, Islamabad</span>
          </span>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-5 bg-blue-700" />

        {/* Timings */}
        <div className="hidden md:flex items-center gap-2 text-[11px] font-medium whitespace-nowrap text-blue-200 tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
          </span>
          <span>Mon – Fri</span>
          <span className="text-blue-500">|</span>
          <span className="text-white font-semibold">11:00 AM – 7:00 PM</span>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-5 bg-blue-700" />

        {/* Actions */}
        <div className="flex items-center gap-3 ml-auto">

          {/* Call */}
          <a
            href="tel:03339352553"
            className="group flex items-center gap-2 bg-blue-700 hover:bg-blue-500 transition-all duration-200 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap border border-blue-500 hover:border-blue-400 shadow-sm"
          >
            <img src={phone} width={12} alt="" className="invert shrink-0 group-hover:scale-110 transition-transform duration-200" />
            <span className="hidden sm:inline">0333 935 2553</span>
            <span className="sm:hidden">Call</span>
          </a>

          {/* Email */}
          <a
            href="mailto:malikcofe95@gmail.com"
            className="group flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-blue-900 transition-all duration-200 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-sm"
          >
            <img src={email} width={12} alt="" className="shrink-0 group-hover:scale-110 transition-transform duration-200" />
            <span className="hidden sm:inline">malikcofe95@gmail.com</span>
            <span className="sm:hidden">Email</span>
          </a>

          {/* Dismiss */}
          <button
            onClick={() => setVisible(false)}
            aria-label="Close"
            className="ml-1 text-blue-400 hover:text-white hover:bg-blue-700 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150 text-base leading-none"
          >
            ×
          </button>
        </div>

      </div>
    </div>
  )
}

export default Navbar1