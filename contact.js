const attempts = new Map();
const windowMs = 10 * 60_000;
const recipient = 'gadomska.anna@gmail.com';

export async function handleContact(req, res) {
  const {RESEND_API_KEY, CONTACT_FROM, CONTACT_ORIGIN} = process.env;
  const ready = Boolean(RESEND_API_KEY && CONTACT_FROM);
  const reply = (status, payload) => {
    res.writeHead(status, {'Content-Type': 'application/json', 'Cache-Control': 'no-store'});
    res.end(JSON.stringify(payload));
  };
  if (req.method === 'GET') return reply(200, {ready});
  if (req.method !== 'POST') return reply(405, {error: 'Method not allowed.'});
  const origin = CONTACT_ORIGIN || `http://${req.headers.host}`;
  if (req.headers.origin !== origin || req.headers['sec-fetch-site'] === 'cross-site') {
    return reply(403, {error: 'Please send your message from the portfolio.'});
  }

  const now = Date.now();
  for (const [ip, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(ip);
  }
  const ip = req.socket.remoteAddress;
  const entry = attempts.get(ip) || {count: 0, expires: now + windowMs};
  if (entry.count >= 5) return reply(429, {error: 'Too many attempts. Please try again later.'});
  entry.count++;
  attempts.set(ip, entry);

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 49152) return reply(413, {error: 'Your message is too long.'});
    chunks.push(chunk);
  }
  const fields = new URLSearchParams(Buffer.concat(chunks).toString());
  if (fields.get('website')) return reply(200, {ok: true});
  const name = fields.get('name')?.trim() || '';
  const email = fields.get('email')?.trim() || '';
  const message = fields.get('message')?.trim() || '';
  if (name.length > 100 || !message || message.length > 3500 ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(400, {error: 'Please enter a valid email and message.'});
  }
  if (!ready) return reply(503, {error: 'Online sending is temporarily unavailable.'});

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [recipient],
        reply_to: email,
        subject: 'New message via Anna’s portfolio website',
        text: `Name: ${name || '(not provided)'}\nReply to: ${email}\n\n${message}`
      }),
      signal: AbortSignal.timeout(10_000)
    });
    if (result.ok) return reply(200, {ok: true});
  } catch {
    // Keep the visitor's message in the form so they can retry.
  }
  return reply(502, {error: 'Couldn’t send your message. Please try again.'});
}
