import React, { useState } from 'react'
import logo from "./assets/logo.jpeg"

// ── Smooth scroll helper ──────────────────────────────────────────────────────
const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ── FAQ data ──────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: 'What types of visas do you handle?',
    a: 'We handle a wide range of visas including tourist, work, student, family sponsorship, and long-term residency visas for countries across Europe, North America, Asia, and the GCC.',
  },
  {
    q: 'How long does the visa process take?',
    a: 'Processing times vary by country and visa type — typically between 5 to 30 business days. We provide estimated timelines upfront so youre never left guessing.',
  },
  {
    q: 'Do you guarantee visa approval?',
    a: 'No agency can legally guarantee approval, as the final decision lies with the embassy. However, our 98% success rate reflects our thorough case preparation and attention to detail.',
  },
  {
    q: 'What documents are generally required?',
    a: 'Requirements differ by destination and visa type, but commonly include a valid passport, bank statements, employment proof, photographs, and application forms. We provide a full checklist specific to your case.',
  },
  {
    q: 'How do I start the process?',
    a: 'Simply contact us via WhatsApp, email, or visit our office in Islamabad. We offer a free initial consultation to assess your case and recommend the best pathway.',
  },
  {
    q: 'Can you help with rejected visa applications?',
    a: 'Yes. We specialise in reviewing previously rejected applications, identifying weaknesses, and resubmitting a stronger, better-documented case.',
  },
  {
    q: 'What are your service charges?',
    a: 'Our fees depend on the complexity of the case and destination country. We are fully transparent — all charges are discussed and agreed upon before any work begins.',
  },
]

// ── FAQ Modal ─────────────────────────────────────────────────────────────────
const FAQModal = ({ onClose }) => {
  const [open, setOpen] = useState(null)

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4'
      style={{ background: 'rgba(10,22,40,0.85)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className='relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-none shadow-2xl'
        onClick={(e) => e.stopPropagation()}
        style={{ borderTop: '4px solid #1d4ed8' }}
      >
        {/* Header */}
        <div className='sticky top-0 bg-white z-10 px-8 py-6 border-b border-gray-100 flex items-center justify-between'>
          <div>
            <p className='text-[10px] tracking-[0.35em] uppercase text-blue-700 font-semibold mb-1'>Support</p>
            <h2 className='text-2xl font-bold text-gray-900' style={{ fontFamily: "'Georgia', serif" }}>
              Frequently Asked Questions
            </h2>
          </div>
          <button
            onClick={onClose}
            className='w-9 h-9 flex items-center justify-center border border-gray-200 text-gray-400 hover:text-blue-700 hover:border-blue-700 transition-all duration-200'
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* FAQ items */}
        <div className='px-8 py-6 flex flex-col divide-y divide-gray-100'>
          {faqs.map((faq, i) => (
            <div key={i} className='py-4'>
              <button
                className='w-full flex items-center justify-between gap-4 text-left group'
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className='text-gray-800 font-medium text-sm group-hover:text-blue-700 transition-colors duration-200'>
                  {faq.q}
                </span>
                <span
                  className='flex-shrink-0 w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-blue-600 group-hover:text-blue-600 transition-all duration-200'
                  style={{ transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </span>
              </button>
              <div
                style={{
                  maxHeight: open === i ? '200px' : '0px',
                  overflow: 'hidden',
                  transition: 'max-height 0.4s cubic-bezier(0.22,1,0.36,1)',
                }}
              >
                <p className='text-gray-500 text-sm leading-relaxed pt-3 pr-8'>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className='px-8 py-6 bg-blue-50 border-t border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-gray-600'>Still have questions? We're happy to help.</p>
          <button
            onClick={() => { onClose(); scrollTo('contact') }}
            className='px-6 py-2.5 bg-blue-700 text-white text-xs tracking-widest uppercase font-semibold hover:bg-blue-600 transition-colors duration-200'
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [showFAQ, setShowFAQ] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  // id = the section's id on the page, or null for external href, or 'faq' for modal
  const links = {
    Services: [
      { label: 'Visa Applications',   action: () => scrollTo('services') },
      { label: 'Work Permits',         action: () => scrollTo('services') },
      { label: 'Family Sponsorship',   action: () => scrollTo('services') },
    ],
    Company: [
      { label: 'About Us',   action: () => scrollTo('about') },
      { label: 'Contact Us', action: () => scrollTo('contact') },
    ],
    Resources: [
      { label: 'Immigration Guide',    action: () => scrollTo('services') },
      { label: 'FAQs',                 action: () => setShowFAQ(true) },
      { label: 'Country Requirements', action: () => scrollTo('services') },
      { label: 'Processing Times',     action: () => scrollTo('services') },
      { label: 'Track Application',    action: () => scrollTo('contact') },
    ],
  }

  const socials = [
    {
      label: 'Facebook',
      href: '#',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/923339352553',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.17 1.535 5.943L.057 23.571a.75.75 0 0 0 .921.921l5.752-1.504A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.5-5.228-1.375l-.372-.215-3.853 1.007 1.029-3.741-.233-.386A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      ),
    },
    {
      label: 'Email',
      href: 'mailto:malikcofe95@gmail.com',
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
  ]

  return (
    <>
      {showFAQ && <FAQModal onClose={() => setShowFAQ(false)} />}

      <footer className='relative w-full bg-[#0a1628] overflow-hidden'>

        {/* Top blue accent bar */}
        <div className='w-full h-1 bg-gradient-to-r from-blue-800 via-blue-500 to-blue-800' />

        {/* Large decorative watermark */}
        <span
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[260px] font-black leading-none select-none pointer-events-none whitespace-nowrap'
          style={{ color: 'rgba(255,255,255,0.02)', fontFamily: "'Georgia', serif" }}
        >
          MALIK
        </span>

        <div className='relative max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-10'>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12'>

            {/* Brand column */}
            <div className='lg:col-span-2 flex flex-col gap-6'>
              <div className='flex items-center gap-3'>
                <div className='rounded-full overflow-hidden flex-shrink-0'>
                  <img className='rounded-full' src={logo} width={50} height={50} alt="Malik & Co. Logo" />
                </div>
                <div className='flex flex-col leading-tight'>
                  <span className='text-white font-bold text-lg tracking-wide'>Malik & Co.</span>
                  <span className='text-blue-400 text-[10px] tracking-[0.3em] uppercase'>Immigration Experts</span>
                </div>
              </div>

              <p className='text-white/50 text-sm leading-relaxed max-w-xs'>
                Trusted by thousands of families and professionals worldwide. We make global immigration simple, transparent, and stress-free.
              </p>

              <div className='flex flex-col gap-3'>
                {[
                  { icon: '📍', text: 'Office No 1 & 2, 2nd Floor, Fazal Arcade, Hillal Road, Islamabad' },
                  { icon: '📞', text: '03339352553' },
                  { icon: '✉️', text: 'malikcofe95@gmail.com' },
                ].map((item, i) => (
                  <div key={i} className='flex items-start gap-3 text-sm text-white/50 hover:text-white/80 transition-colors duration-200 cursor-default'>
                    <span className='text-base mt-0.5'>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className='flex gap-3 mt-1'>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel='noreferrer'
                    className='w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-blue-500 hover:bg-blue-600/20 transition-all duration-300'
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Nav link columns */}
            {Object.entries(links).map(([heading, items]) => (
              <div key={heading} className='flex flex-col gap-4'>
                <div className='flex items-center gap-2 mb-1'>
                  <div className='w-4 h-[2px] bg-blue-500' />
                  <h4 className='text-white text-xs font-bold tracking-[0.25em] uppercase'>{heading}</h4>
                </div>
                <ul className='flex flex-col gap-3'>
                  {items.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={item.action}
                        className='text-white/45 text-sm hover:text-blue-400 transition-colors duration-200 hover:translate-x-1 inline-block transform text-left'
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter strip */}
          <div className='mt-16 border border-white/8 bg-white/3 px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6'>
            <div className='flex flex-col gap-1'>
              <h4 className='text-white font-semibold text-base tracking-wide'>Stay Updated</h4>
              <p className='text-white/40 text-sm'>Get the latest immigration news & policy updates.</p>
            </div>

            {subscribed ? (
              <div className='flex items-center gap-2 text-blue-400 text-sm font-medium'>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className='flex w-full md:w-auto'>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter your email'
                  className='px-4 py-2.5 bg-white/8 border border-white/10 border-r-0 text-white text-sm placeholder-white/25 outline-none focus:border-blue-500 transition-colors duration-200 w-full md:w-64'
                />
                <button
                  type='submit'
                  className='px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest uppercase transition-colors duration-200 whitespace-nowrap'
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Bottom bar */}
          <div className='mt-10 pt-6 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4'>
            <p className='text-white/25 text-xs tracking-wide'>
              © {new Date().getFullYear()} Malik & Co. Immigration. All rights reserved.
            </p>
            <div className='flex gap-6'>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <a key={item} href='#' className='text-white/25 text-xs hover:text-blue-400 transition-colors duration-200'>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer