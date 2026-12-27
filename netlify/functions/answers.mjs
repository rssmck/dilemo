// Typed answers to the "what was it?" follow-ups. Anonymous: no names, no ids, no IPs kept.
// Each question keeps its last 400 answers; anyone who answers gets a random dozen back.
import { getStore } from '@netlify/blobs'

const blocked = /(https?:|www\.|\.com\b|\.co\.uk|@\w|(\d[\s-]?){8,}|nigg|faggot|retard|tranny|\bpaki|\bkike|spastic)/i

export default async (req) => {
  const q = new URL(req.url).searchParams.get('q') || ''
  if (!/^[a-z0-9]{1,10}$/.test(q)) return Response.json({ answers: [] }, { status: 400 })
  const store = getStore({ name: 'answers', consistency: 'strong' })
  let list = (await store.get(q, { type: 'json' })) || []
  if (req.method === 'POST') {
    let body = {}
    try { body = await req.json() } catch {}
    const text = String(body.text || '').toLowerCase().replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120)
    if (text.length >= 2 && !blocked.test(text)) {
      list.push({ t: text, at: Date.now() })
      if (list.length > 400) list = list.slice(-400)
      await store.setJSON(q, list)
    }
  }
  const pool = list.slice(-80), out = []
  while (pool.length && out.length < 12) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0].t)
  return Response.json({ answers: out }, { headers: { 'cache-control': 'no-store' } })
}

export const config = { path: '/api/answers' }
