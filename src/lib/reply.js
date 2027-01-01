// Not wired yet: the destination is still to be agreed.
// Locally it pretends to succeed so the thank-you pages can be seen. In a build it always fails,
// so nobody can believe a reply was sent when it wasn't.
export async function sendReply(reply) {
  if (!import.meta.env.DEV) throw new Error('reply endpoint not connected')
  console.info('reply (not sent)', reply)
}
