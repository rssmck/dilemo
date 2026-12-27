// Who played: one line per finished game or room joined. A typed first name if they gave one,
// a random id per phone so plays can be counted, the mode and the score. Readable only with the owner's key.
import { getStore } from '@netlify/blobs'

const KEY_HASH = '06eb047ab176921fa249729f8eb40abf336ae4862f96c26fa494535559369181'
const ok = (b, status = 200) => Response.json(b, { status, headers: { 'cache-control': 'no-store' } })
const clean = (x, n) => String(x || '').replace(/[^\p{L}\p{N} ._'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n)
const sha = async t => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), b => b.toString(16).padStart(2, '0')).join('')

export default async req => {
  const store = getStore({ name: 'plays', consistency: 'strong' })
  const today = Math.floor(Date.now() / 86400000)
  if (req.method === 'POST') {
    let b = {}
    try { b = await req.json() } catch {}
    const n = Number.isInteger(b.n) && b.n >= 0 && b.n <= 500 ? b.n : null
    const at = Date.now()
    await store.setJSON(today + '/' + at + '-' + Math.random().toString(36).slice(2, 8), { name: clean(b.name, 16), mode: clean(b.mode, 30), n, dev: clean(b.dev, 16), at })
    return ok({})
  }
  const k = new URL(req.url).searchParams.get('k') || ''
  if (!k || (await sha(k)) !== KEY_HASH) return ok({ error: 'no' }, 403)
  const days = []
  for (let d = today; d > today - 14; d--) {
    const { blobs } = await store.list({ prefix: d + '/' })
    const plays = (await Promise.all(blobs.slice(-400).map(x => store.get(x.key, { type: 'json' })))).filter(Boolean).sort((a, b) => b.at - a.at)
    days.push({ day: d, plays })
  }
  return ok({ days })
}

export const config = { path: '/api/stats' }
