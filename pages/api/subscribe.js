export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { name, email } = req.body || {}
  if (!email) return res.status(400).json({ error: 'Email required' })

  const BREVO_KEY = process.env.BREVO_API_KEY
  if (!BREVO_KEY) return res.status(500).json({ error: 'BREVO_API_KEY not set in env' })

  // Replace these with your real PDF URLs (public folder or CDN)
  const mainPdfUrl = process.env.MAIN_PDF_URL || 'https://yourdomain.com/pdfs/main.pdf'
  // const bonusPdfUrls = [ ... ] // used in Brevo automation, not sent here

  const headers = {
    'Content-Type': 'application/json',
    'api-key': BREVO_KEY
  }

  try {
    // 1) Create or update contact in Brevo
    await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        email,
        attributes: { FIRSTNAME: name || '' },
        listIds: [], // optionally add a list id to group subscribers
        updateEnabled: true
      })
    })

    // 2) Send immediate transactional email with main PDF link
    const sendResp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sender: { name: 'Zenvic Media', email: 'noreply@zenvicmedia.com' },
        to: [{ email, name }],
        subject: 'Your Salon Growth Blueprint — Download',
        htmlContent: `<p>Hi ${name || ''},</p><p>Thanks for signing up — download your main PDF here: <a href="${mainPdfUrl}">Get the Salon Growth Blueprint</a></p><p>You'll receive 5 follow-up bonus guides automatically.</p>`
      })
    })

    if (!sendResp.ok) {
      const errorText = await sendResp.text()
      console.error('Brevo send error', errorText)
      return res.status(500).json({ error: 'Failed to send transactional email' })
    }

    // 3) Optionally: update contact with a custom attribute to trigger Automation in Brevo dashboard
    // Example: set attribute START_AUTOMATION = 'true'
    await fetch(`https://api.brevo.com/v3/contacts/attributes`, {
      method: 'POST',
      headers,
      body: JSON.stringify({}) // no-op; keep for reference
    }).catch(()=>{})

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message || 'Server error' })
  }
}
