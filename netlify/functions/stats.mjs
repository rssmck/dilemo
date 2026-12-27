// Who played and what they said. One line per finished game or room joined: a typed first name if they gave one,
// a random id per phone, the mode, the score and each yes or no. Plus a running yes/no count per question
// (real crowd numbers for later) and every room's votes. Readable only with the owner's key.
import { getStore } from '@netlify/blobs'

const KEY_HASH = '06eb047ab176921fa249729f8eb40abf336ae4862f96c26fa494535559369181'
const ok = (b, status = 200) => Response.json(b, { status, headers: { 'cache-control': 'no-store' } })
const clean = (x, n) => String(x || '').replace(/[^\p{L}\p{N} ._'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n)
const qid = s => { let h = 5381; for (const ch of s) h = (Math.imul(h, 33) ^ ch.codePointAt(0)) >>> 0; return h.toString(36) }
const sha = async t => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), b => b.toString(16).padStart(2, '0')).join('')
const okId = x => typeof x === 'string' && /^[a-z0-9]{8,24}$/.test(x)

export default async req => {
  const store = getStore({ name: 'plays', consistency: 'strong' })
  const today = Math.floor(Date.now() / 86400000)
  if (req.method === 'POST') {
    let b = {}
    try { b = await req.json() } catch {}
    const at = Date.now(), name = clean(b.name, 16), mode = clean(b.mode, 30), dev = clean(b.dev, 16)
    const answers = (Array.isArray(b.answers) ? b.answers.slice(0, 40) : []).filter(a => Array.isArray(a) && typeof a[1] === 'string' && a[1].length <= 400 && Number.isInteger(a[2]) && a[2] >= 0 && a[2] < 6)
    // the running count per question
    if (answers.length) {
      const tally = getStore({ name: 'tally', consistency: 'strong' })
      for (const a of answers) {
        const key = qid(a[1]), cur = (await tally.get(key, { type: 'json' })) || { t: a[1], c: clean(a[0], 40), m: mode, y: 0, n: 0 }
        const said = typeof a[3] === 'string' && a[3].trim() ? String(a[3]).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 200) : ''
        if (said) cur.said = (cur.said || []).concat([[name || 'no name', said]]).slice(-100)
        else if (a[1].includes('::')) { cur.o = cur.o || {}; cur.o[a[2]] = (cur.o[a[2]] || 0) + 1 } else if (a[2]) cur.y++; else cur.n++
        cur.who = (cur.who || []).concat([[name || 'no name', a[2]]]).slice(-60)
        await tally.setJSON(key, cur)
      }
    }
    // a room vote joins that player's line for the room
    if (okId(b.room)) {
      const key = today + '/r-' + b.room + '-' + (dev || 'x')
      const cur = (await store.get(key, { type: 'json' })) || { name, mode, dev, at, n: 0, answers: [] }
      cur.answers.push(...answers.map(a => typeof a[3] === 'string' ? [a[1], a[2], a[3].slice(0, 200)] : [a[1], a[2]])); cur.n = cur.answers.length; cur.name = name || cur.name
      await store.setJSON(key, cur)
      return ok({})
    }
    const n = Number.isInteger(b.n) && b.n >= 0 && b.n <= 500 ? b.n : null
    await store.setJSON(today + '/' + at + '-' + Math.random().toString(36).slice(2, 8), { name, mode, n, dev, at, answers: answers.map(a => typeof a[3] === 'string' ? [a[1], a[2], a[3].slice(0, 200)] : [a[1], a[2]]) })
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
  const tally = getStore({ name: 'tally', consistency: 'strong' })
  const crowd = (await Promise.all((await tally.list()).blobs.slice(0, 3000).map(x => tally.get(x.key, { type: 'json' })))).filter(Boolean).sort((a, b) => (b.y + b.n + Object.values(b.o || {}).reduce((x, y) => x + y, 0)) - (a.y + a.n + Object.values(a.o || {}).reduce((x, y) => x + y, 0)))
  // every room so far, with who said what
  const rs = getStore({ name: 'rooms', consistency: 'strong' })
  const all = (await rs.list()).blobs.map(x => x.key)
  const ids = [...new Set(all.filter(x => x.endsWith('/meta')).map(x => x.split('/')[0]))]
  const rooms = (await Promise.all(ids.map(async id => {
    const meta = await rs.get(id + '/meta', { type: 'json' })
    if (!meta || meta.i < 0) return null
    const ps = (await Promise.all(all.filter(x => x.startsWith(id + '/p/')).map(async x => ({ pid: x.split('/').pop(), ...(await rs.get(x, { type: 'json' }) || {}) })))).sort((a, b) => (a.at || 0) - (b.at || 0))
    const qs = []
    for (let i = 0; i <= meta.i && i < meta.deck.length; i++) {
      const votes = (await Promise.all(all.filter(x => x.startsWith(id + '/v/' + i + '/')).map(async x => {
        const v = await rs.get(x, { type: 'json' }), p = ps.find(p => p.pid === x.split('/').pop())
        return v && { name: p?.name || 'no name', v: v.v, g: v.g, t: v.t || '' }
      }))).filter(Boolean)
      qs.push({ t: meta.deck[i][1], votes })
    }
    const chat = (await rs.get(id + '/chat', { type: 'json' }) || []).map(m => [ps[m[0] - 1]?.name || 'player ' + m[0], m[1]])
    return { id, mode: meta.mode, at: meta.at, players: ps.map(p => p.name || 'no name'), qs, chat }
  }))).filter(Boolean).sort((a, b) => b.at - a.at).slice(0, 60)
  return ok({ days, crowd, rooms })
}

export const config = { path: '/api/stats' }
