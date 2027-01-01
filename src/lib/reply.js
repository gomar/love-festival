// Sends a reply to our private Google Sheet, through the small script in the private repo (google/reponses.gs).
// Its address is in the encrypted content, so only guests have it. No address yet: locally it pretends to
// succeed so the thank-you pages can be seen, in a build it fails, so nobody believes a reply was sent.
export async function sendReply(to, reply) {
  if (!to && import.meta.env.DEV) return console.info('reply (not sent)', reply)
  if (!to) throw new Error('reply endpoint not connected')
  // A plain text body on purpose: with a JSON header the browser asks for a permission Google doesn't answer.
  const res = await fetch(to, { method: 'POST', body: JSON.stringify(reply), signal: AbortSignal.timeout?.(30000) })
  if (!(await res.json()).ok) throw new Error('reply refused')
}
