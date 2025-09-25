import { useState } from 'react'

const testimonials = [
  { name: 'Anita Sharma', role: 'Salon Owner', text: 'Zenvic doubled our bookings in 6 weeks!', img: '/images/testimonials/avatar1.svg' },
  { name: 'Rohit Singh', role: 'Barber', text: 'Their local ads filled my slow afternoons.', img: '/images/testimonials/avatar2.svg' },
  { name: 'Meera Joshi', role: 'Stylist', text: 'Clients come back more often now — great retention work.', img: '/images/testimonials/avatar3.svg' },
  { name: 'Sana Patel', role: 'Salon Manager', text: 'The social content they made looked premium and sold services.', img: '/images/testimonials/avatar4.svg' },
  { name: 'Vikram Rao', role: 'Owner', text: 'Smart booking funnels — we cut no-shows significantly.', img: '/images/testimonials/avatar5.svg' },
  { name: 'Priya Verma', role: 'Stylist', text: 'Great creatives and hands-on management — real results.', img: '/images/testimonials/avatar6.svg' },
  { name: 'Karan Mehta', role: 'Founder', text: 'Zenvic turned our slow months into busy months.', img: '/images/testimonials/avatar7.svg' }
]

export default function Home() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!email) { setError('Please enter an email'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
      })
      const data = await res.json()
      if (res.ok) {
        setSuccess('Check your inbox — main PDF sent. Bonus emails will follow.')
        setName(''); setEmail('')
      } else {
        setError(data?.error || 'Subscription failed')
      }
    } catch (err) {
      setError(err.message || 'Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-zenvicCream text-zenvicGray">
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/images/logo.svg" alt="Zenvic Media" className="w-12 h-12"/>
          <span className="text-xl font-semibold">Zenvic Media</span>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#services">Services</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <section className="flex flex-col md:flex-row items-center gap-8 py-8">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Get Your Free <span className="text-pink-600">Salon Growth Blueprint</span> + 5 Bonus Guides</h1>
            <p className="mb-6 text-neutral-600">Pinpointed tactics to increase clients, boost bookings, and raise your salon revenue. Immediate download after signup.</p>

            <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm w-full max-w-md">
              <label className="block text-xs font-medium">Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} className="w-full border p-2 rounded mb-3" placeholder="Your name (optional)"/>
              <label className="block text-xs font-medium">Email</label>
              <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required className="w-full border p-2 rounded mb-3" placeholder="you@yourdomain.com"/>
              <button type="submit" disabled={loading} className="w-full bg-pink-400 text-white p-2 rounded font-semibold">{loading ? 'Sending...' : 'Get My Free Guide'}</button>
              {success && <p className="mt-3 text-sm text-green-700">{success}</p>}
              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            </form>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Common salon pain points</h3>
              <ul className="list-disc ml-5 text-sm text-neutral-600">
                <li>Empty midweek slots and inconsistent bookings</li>
                <li>Low client retention and few repeat visits</li>
                <li>Poor local visibility and ad ROI</li>
                <li>Unoptimized booking funnel and high no-shows</li>
              </ul>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold mb-2">What you'll get</h4>
              <ol className="list-decimal ml-5 text-sm text-neutral-600">
                <li>Main PDF: How to increase your clients (instant)</li>
                <li>5 follow-up bonus guides (booking funnels, retention, ads, upsells, reviews)</li>
                <li>Easy implementation checklist</li>
              </ol>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="h-40 bg-zenvicBlush rounded">Hero / media slot</div>
              <div className="h-40 bg-zenvicBeige rounded">Portfolio / media slot</div>
              <div className="h-40 bg-white rounded p-3">Gallery slot</div>
              <div className="h-40 bg-white rounded p-3">Gallery slot</div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-8">
          <h2 className="text-2xl font-bold mb-4">What salon owners say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((t,i)=>(
              <div key={i} className="bg-white p-4 rounded shadow-sm flex gap-3">
                <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full"/>
                <div>
                  <p className="text-sm">“{t.text}”</p>
                  <p className="mt-2 text-xs font-semibold">{t.name} <span className="text-neutral-500">— {t.role}</span></p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="py-8">
          <h2 className="text-2xl font-bold mb-4">How Zenvic Media helps</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow-sm">
              <h4 className="font-semibold">Social & Content</h4>
              <p className="text-sm text-neutral-600">Premium creatives and consistent posting that attracts local clients.</p>
            </div>
            <div className="bg-white p-4 rounded shadow-sm">
              <h4 className="font-semibold">Bookings & Funnels</h4>
              <p className="text-sm text-neutral-600">Optimized booking flows to reduce no-shows and fill empty slots.</p>
            </div>
            <div className="bg-white p-4 rounded shadow-sm">
              <h4 className="font-semibold">Paid Ads & ROI</h4>
              <p className="text-sm text-neutral-600">Targeted local ads that bring measurable bookings.</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="mt-12 bg-white py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="font-semibold">Zenvic Media</p>
            <p className="text-sm text-neutral-600">Helping salons grow with predictable bookings.</p>
          </div>
          <div className="text-sm text-neutral-600">
            <p>Contact: hello@zenvicmedia.com</p>
            <p className="mt-1">© {new Date().getFullYear()} Zenvic Media — Privacy: PDFs contain a download link.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
