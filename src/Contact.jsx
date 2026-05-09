import React, { useState } from 'react'

const BACKEND_URL = 'http://localhost:5000' // ← change to Render URL when deploying

const inputBase = {
  width: '100%',
  padding: '11px 16px',
  borderRadius: '10px',
  border: '1.5px solid #dbeafe',
  background: '#f8faff',
  color: '#1e3a8a',
  fontSize: '14px',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
}

const InputField = ({ label, type = 'text', name, value, onChange, placeholder, required }) => {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#1d4ed8' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          borderColor: focused ? '#2563eb' : '#dbeafe',
          boxShadow: focused ? '0 0 0 3px rgba(37,99,235,0.10)' : 'none',
        }}
      />
    </div>
  )
}

const SelectField = ({ label, name, value, onChange, options, required }) => {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#1d4ed8' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          borderColor: focused ? '#2563eb' : '#dbeafe',
          boxShadow: focused ? '0 0 0 3px rgba(37,99,235,0.10)' : 'none',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231d4ed8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 14px center',
          paddingRight: '36px',
        }}
      >
        <option value="">Select an option</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

const TextAreaField = ({ label, name, value, onChange, placeholder, required }) => {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#1d4ed8' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={4}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          borderColor: focused ? '#2563eb' : '#dbeafe',
          boxShadow: focused ? '0 0 0 3px rgba(37,99,235,0.10)' : 'none',
          resize: 'vertical',
          minHeight: '110px',
        }}
      />
    </div>
  )
}

const contactInfo = [
  {
    icon: '📍',
    label: 'Office Address',
    value: 'Office No 1 & 2, Fazal Arcade,\nHillal Road, F-11 Markaz, Islamabad',
  },
  {
    icon: '📞',
    label: 'Phone Number',
    value: '0333 935 2553',
    href: 'tel:03339352553',
  },
  {
    icon: '✉️',
    label: 'Email Address',
    value: 'malikcofe95@gmail.com',
    href: 'mailto:malikcofe95@gmail.com',
  },
  {
    icon: '🕐',
    label: 'Working Hours',
    value: 'Mon – Fri: 11:00 AM – 7:00 PM',
  },
]

const Contact = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', country: '', visa: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [errorMsg, setErrorMsg]   = useState('')

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    try {
      const res = await fetch(`${'http://localhost:5000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:        form.name,
          email:       form.email,
          phone:       form.phone,
          destination: `${form.country} — ${form.visa}`,
          message:     form.message,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setSubmitted(true)
        setForm({ name: '', email: '', phone: '', country: '', visa: '', message: '' })
      } else {
        setErrorMsg(data.error || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      setErrorMsg('Could not reach the server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative bg-white py-20 px-6 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(219,234,254,0.55) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-14 relative z-10 max-w-2xl mx-auto">
        <p className="text-[11px] tracking-[0.35em] uppercase font-bold mb-3" style={{ color: '#2563eb' }}>
          Get In Touch
        </p>
        <h2 className="text-4xl font-bold mb-4" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
          Start Your Visa Journey
        </h2>
        <div className="mx-auto rounded-full mb-5" style={{ width: 48, height: 3, background: '#2563eb' }} />
        <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
          Fill out the form below and our expert consultants will get back to you within 24 hours.
        </p>
      </div>

      {/* Main grid */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

        {/* ── LEFT: Info panel ── */}
        <div className="lg:col-span-2 flex flex-col gap-5">

          {/* Info card */}
          <div className="rounded-2xl p-7 flex flex-col gap-6"
               style={{ background: 'linear-gradient(145deg,#1e3a8a,#2563eb)', boxShadow: '0 12px 40px rgba(37,99,235,0.25)' }}>
            <div>
              <p className="text-blue-200 text-[10px] tracking-[0.3em] uppercase font-bold mb-1">Contact Details</p>
              <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
                Malik & Co.<br />
                <span className="text-blue-200 text-sm font-normal tracking-widest">Visa Consultants</span>
              </h3>
            </div>

            <div className="flex flex-col gap-5">
              {contactInfo.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                       style={{ background: 'rgba(255,255,255,0.12)' }}>
                    {icon}
                  </div>
                  <div>
                    <p className="text-blue-200 text-[10px] tracking-widest uppercase font-semibold mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-white text-sm font-medium hover:text-blue-200 transition-colors duration-200"
                         style={{ whiteSpace: 'pre-line' }}>
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm font-medium" style={{ whiteSpace: 'pre-line' }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Availability badge */}
            <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <p className="text-blue-200 text-[11px]">Currently accepting new applications</p>
            </div>
          </div>

          {/* Why choose us card */}
          <div className="rounded-2xl p-6 flex flex-col gap-3"
               style={{ background: '#eff6ff', border: '1.5px solid #dbeafe' }}>
            <p className="text-[10px] tracking-[0.3em] uppercase font-bold" style={{ color: '#2563eb' }}>Why Choose Us</p>
            {[
              '✅ Free initial consultation',
              '⚡ Response within 24 hours',
              '🔒 100% confidential process',
              '🌍 50+ countries covered',
            ].map(item => (
              <p key={item} className="text-sm font-medium" style={{ color: '#1e3a8a' }}>{item}</p>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Form ── */}
        <div className="lg:col-span-3 rounded-2xl p-8"
             style={{ background: '#fff', border: '1.5px solid #dbeafe', boxShadow: '0 8px 40px rgba(37,99,235,0.08)' }}>

          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                   style={{ background: '#eff6ff', border: '2px solid #2563eb' }}>
                ✅
              </div>
              <h3 className="text-2xl font-bold" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>
                Message Sent!
              </h3>
              <p className="text-sm max-w-sm" style={{ color: '#64748b' }}>
                Thank you for reaching out. Our team will contact you within 24 hours to discuss your visa requirements.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-2.5 rounded-full text-sm font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ background: '#1e3a8a' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase font-bold mb-1" style={{ color: '#2563eb' }}>Book a Free Consultation</p>
                <h3 className="text-xl font-bold" style={{ color: '#1e3a8a', fontFamily: "'Georgia', serif" }}>Tell Us About Your Case</h3>
              </div>

              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Full Name"    name="name"  value={form.name}  onChange={handleChange} placeholder="e.g. Ahmed Raza"  required />
                <InputField label="Phone Number" type="tel"   name="phone" value={form.phone} onChange={handleChange} placeholder="0333 000 0000" required />
              </div>

              {/* Email */}
              <InputField label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />

              {/* Country + Visa */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectField
                  label="Destination Country" name="country" value={form.country} onChange={handleChange} required
                  options={['United States','United Kingdom','Canada','Germany','Australia','Italy','Japan','Turkey','Other']}
                />
                <SelectField
                  label="Visa Type" name="visa" value={form.visa} onChange={handleChange} required
                  options={['Tourist Visa','Student Visa','Work Visa','PR / Immigration','Schengen Visa','Business Visa','Family Visa','Other']}
                />
              </div>

              {/* Message */}
              <TextAreaField
                label="Your Message" name="message" value={form.message} onChange={handleChange}
                placeholder="Briefly describe your situation and any questions you have..." required
              />

              {/* Error message */}
              {errorMsg && (
                <div className="py-3 px-4 rounded-xl text-sm font-semibold"
                     style={{ background: '#fee2e2', color: '#dc2626' }}>
                  ❌ {errorMsg}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-sm font-bold tracking-wide text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
                style={{
                  background: loading ? '#60a5fa' : 'linear-gradient(135deg,#1e3a8a,#2563eb)',
                  boxShadow: '0 4px 20px rgba(37,99,235,0.30)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>Send Message →</>
                )}
              </button>

              <p className="text-center text-[11px]" style={{ color: '#94a3b8' }}>
                🔒 Your information is 100% confidential and never shared.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact