// Daily run scores: a histogram per day, nothing else. Answers how many players you beat.
import { getStore } from '@netlify/blobs'

const ok = b => Response.json(b, { headers: { 'cache-control': 'no-store' } })

export default async req => {
  if (req.method !== 'POST') return ok({})
  let b = {}
  try { b = await req.json() } catch {}
  const today = Math.floor(Date.now() / 86400000)
  const n = Math.round(Number(b.n))
  if (![today - 1, today].includes(b.day) || !(n >= 0 && n <= 300)) return ok({})
  const store = getStore({ name: 'scores', consistency: 'strong' })
  const key = String(b.day)
  const h = (await store.get(key, { type: 'json' })) || []
  h[n] = (h[n] || 0) + 1
  await store.setJSON(key, h)
  // until there are lots of real players, a baseline crowd keeps the comparison meaningful
  const base = k => 100 * Math.exp(-((k - 10) ** 2) / (2 * 3.5 ** 2)) / (3.5 * Math.sqrt(2 * Math.PI))
  let below = 0, total = 0
  for (let k = 0; k <= 60; k++) {
    const c = (h[k] || 0) + base(k) - (k === n ? 1 : 0)
    total += c
    if (k < n) below += c
    if (k === n) below += c / 2
  }
  return ok({ beat: Math.max(0, Math.min(99, Math.round(100 * below / total))), players: h.reduce((a, x) => a + (x || 0), 0) })
}

export const config = { path: '/api/score' }
