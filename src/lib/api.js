/**
 * Sign-up submission.
 * NOT WIRED YET — replace with a real POST to the Sabi Ride backend, e.g.
 *   return fetch('/api/signup', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) })
 * Until then this only simulates a network round-trip; nothing is sent anywhere.
 */
export async function submitSignup(data) {
  await new Promise((r) => setTimeout(r, 900));
  return { ok: true, data };
}
