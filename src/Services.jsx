import React from 'react'

const countries = [
  { name: 'United States', short: 'USA',       flag: '🇺🇸', visa: 'Tourist · Work · Student',                  image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&q=80' },
  { name: 'United Kingdom', short: 'UK',        flag: '🇬🇧', visa: 'Skilled Worker · Student · Visit',           image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80' },
  { name: 'Canada',         short: 'Canada',    flag: '🇨🇦', visa: 'PR · Express Entry · Study',                 image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&q=80' },
  { name: 'Germany',        short: 'Germany',   flag: '🇩🇪', visa: 'Job Seeker · Student · Schengen',            image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80' },
  { name: 'Japan',          short: 'Japan',     flag: '🇯🇵', visa: 'Tourist · Work · Cultural',                  image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80' },
  { name: 'Italy',          short: 'Italy',     flag: '🇮🇹', visa: 'Schengen · Student · Elective Residency',    image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80' },
  { name: 'Turkey',         short: 'Turkey',    flag: '🇹🇷', visa: 'Tourist · Business · e-Visa',                image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80' },
  { name: 'Australia',      short: 'Australia', flag: '🇦🇺', visa: 'Skilled · Working Holiday · Student',        image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80' },
]

const scrollToContact = () => {
  const contactSection = document.getElementById('contact')
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' })
  }
}

const CountryCard = ({ name, short, flag, visa, image }) => (
  <div
    className="relative overflow-hidden rounded-2xl cursor-pointer group"
    style={{ height: '280px', boxShadow: '0 8px 32px rgba(30,58,138,0.13)', border: '1.5px solid #dbeafe' }}
  >
    <img
      src={image} alt={name}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
    />

    <div className="absolute inset-0"
         style={{ background: 'linear-gradient(to top, rgba(10,25,80,0.82) 0%, rgba(10,25,80,0.25) 50%, transparent 100%)' }} />

    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
         style={{ background: 'linear-gradient(to top, rgba(29,78,216,0.75) 0%, rgba(37,99,235,0.30) 60%, transparent 100%)' }} />

    <div className="absolute top-4 right-4 text-2xl drop-shadow-lg select-none translate-y-0 group-hover:-translate-y-1 transition-transform duration-300">
      {flag}
    </div>

    <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-8 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
      <h3 className="text-white text-2xl font-bold leading-tight mb-1"
          style={{ fontFamily: "'Georgia', serif", textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
        {short}
      </h3>
      <p className="text-blue-200 text-[11px] tracking-widest uppercase font-semibold mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
        {visa}
      </p>
      <div className="h-[2px] rounded-full bg-yellow-400 w-0 group-hover:w-12 transition-all duration-500" />
    </div>

    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <button
        onClick={scrollToContact}
        className="px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
        style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(6px)' }}
      >
        Apply Now →
      </button>
    </div>
  </div>
)

const Services = () => {
  return (
    <section className="bg-white py-20 px-6 relative overflow-hidden" id='services'>

      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(219,234,254,0.5) 0%, transparent 70%)' }} />

      <div className="text-center mb-14 relative z-10 max-w-2xl mx-auto">
        <p className="text-[11px] tracking-[0.35em] uppercase font-bold mb-3" style={{ color: '#2563eb' }}>
          Global Reach
        </p>
        <h2 className="text-4xl font-bold mb-4" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
          Countries We Support
        </h2>
        <div className="mx-auto rounded-full mb-5" style={{ width: 48, height: 3, background: '#2563eb' }} />
        <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
          Immigration and visa services tailored for each destination —
          expert guidance from application to approval.
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {countries.map((country, i) => (
          <CountryCard key={i} {...country} />
        ))}
      </div>

      <div className="text-center mt-14 relative z-10 flex flex-col justify-center items-center">
        <p className="text-sm mb-5" style={{ color: '#94a3b8' }}>
          Don't see your destination? We cover 50+ countries worldwide.
        </p>
        <button
          onClick={scrollToContact}
          className="text-sm mb-5 text-white font-bold p-2 rounded-md border w-80 bg-blue-900 hover:bg-blue-800 transition-colors duration-300 cursor-pointer"
        >
          Contact us to get to your desired destination
        </button>
      </div>

    </section>
  )
}

export default Services