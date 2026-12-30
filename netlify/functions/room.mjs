// Rooms. Every phone talks to this function instead of to each other, so rooms work on any network
// and survive a phone locking or switching apps. Nothing personal is kept: a typed first name at most.
// Keys, all under the room id:
//   meta              { mode, max, deck, host, i, ended, broken, at }
//   p/<pid>           { name, at }            one per player
//   v/<i>/<pid>       { v, g }                one per vote
//   r/<i>             { answers, scores }     the result, written once everyone has voted
import { getStore } from '@netlify/blobs'

const MAX = { NYE: 10, couples: 2, duel: 2, party: 10, 'after dark': 10, 'with someone': 2, unhinged: 10, ridiculous: 10, wild: 10 }
const DUO = ['couples', 'duel', 'after dark', 'with someone']
const ok = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
const token = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('')
const clean = n => String(n || '').replace(/[^\p{L}\p{N} ._'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16)
// same short code the phones use for a question
const qid = s => { let h = 5381; for (const ch of s) h = (Math.imul(h, 33) ^ ch.codePointAt(0)) >>> 0; return h.toString(36) }
const seenList = x => Array.isArray(x) ? x.slice(-3000).filter(k => typeof k === 'string' && /^[a-z0-9]{1,10}$/.test(k)) : []
const okId = x => typeof x === 'string' && /^[a-z0-9]{8,24}$/.test(x)

// NYE: games are 100 long; a split question has a yes side and a no side, chosen by how the room just answered
const LEN = { NYE: 100 }
const limit = m => Math.min(m.deck.length, m.len || m.deck.length)
function deal(meta, res) {
  meta.i++
  const q = meta.deck[meta.i]
  if (q && q[1].includes('^^')) {
    const a = res?.answers || [], y = a.filter(x => x[1] === 1).length, n = a.filter(x => x[1] === 0).length
    const [yes, no] = q[1].split('^^'); q[1] = y >= n ? yes : no
  }
}
// with someone: a new pick once about five questions have gone, at the end of a chain
const pickDue = m => m.deck[m.i + 1] && m.deck[m.i][2] !== m.deck[m.i + 1][2] && (m.since || 0) >= 5

async function players(store, id) {
  const { blobs } = await store.list({ prefix: id + '/p/' })
  const list = await Promise.all(blobs.map(async b => ({ pid: b.key.split('/').pop(), ...(await store.get(b.key, { type: 'json' }) || {}) })))
  return list.sort((a, b) => (a.at || 0) - (b.at || 0) || (a.pid < b.pid ? -1 : 1))
}

async function result(store, id, meta, list) {
  const i = meta.i
  if (i < 0) return null
  const done = await store.get(`${id}/r/${i}`, { type: 'json' })
  if (done) return done
  const { blobs } = await store.list({ prefix: `${id}/v/${i}/` })
  if (blobs.length < list.length) { const got = new Set(blobs.map(b => b.key.split('/').pop())); return { waiting: blobs.length, left: list.map((p, k) => got.has(p.pid) ? 0 : k + 1).filter(Boolean) } }
  const votes = new Map(await Promise.all(blobs.map(async b => [b.key.split('/').pop(), await store.get(b.key, { type: 'json' })])))
  const rows = list.map((p, k) => [k + 1, votes.get(p.pid)]).filter(r => r[1])
  const duo = list.length === 2 && DUO.includes(meta.mode)
  const prev = i > 0 ? await store.get(`${id}/r/${i - 1}`, { type: 'json' }) : null
  const scores = Array.from({ length: list.length }, (_, k) => prev?.scores?.[k] || 0)
  const answers = rows.map(([n, x]) => {
    const other = rows.find(r => r[0] !== n)
    const right = duo && other && x.g !== null ? x.g === other[1].v : null
    if (right) scores[n - 1]++
    return x.t ? [n, x.v, right, x.t] : [n, x.v, right]
  })
  const res = { answers, scores }
  await store.setJSON(`${id}/r/${i}`, res)
  return res
}

export default async req => {
  if (req.method !== 'POST') return ok({ error: 'post only' }, 405)
  let b = {}
  try { b = await req.json() } catch {}
  const store = getStore({ name: 'rooms', consistency: 'strong' })

  if (b.op === 'create') {
    const mode = MAX[b.mode] ? b.mode : 'party'
    const deck = Array.isArray(b.deck) ? b.deck.slice(0, MAX[b.mode] && b.mode === 'NYE' ? 600 : 400).filter(q => Array.isArray(q) && typeof q[0] === 'string' && typeof q[1] === 'string').map((q, k) => [q[0].slice(0, 40), q[1].slice(0, 600), Number.isInteger(q[2]) ? q[2] : 100000 + k]) : []
    if (!deck.length) return ok({ error: 'no questions' }, 400)
    const id = token(12), pid = token(16), at = Date.now()
    const tiers = {}
    if (mode === 'NYE' && b.tiers && typeof b.tiers === 'object') for (const [k, v] of Object.entries(b.tiers).slice(0, 40)) if (typeof k === 'string' && Number.isInteger(v) && v >= 1 && v <= 4) tiers[k.slice(0, 40)] = v
    await store.setJSON(`${id}/meta`, { mode, max: MAX[mode], deck, host: pid, i: -1, ended: false, broken: false, at, len: LEN[mode], tiers })
    await store.setJSON(`${id}/p/${pid}`, { name: clean(b.name), at })
    await store.setJSON(`${id}/s/${pid}`, seenList(b.seen))
    return ok({ id, pid })
  }

  if (!okId(b.id)) return ok({ error: 'bad room' }, 400)
  const meta = await store.get(`${b.id}/meta`, { type: 'json' })
  if (!meta) return ok({ closed: true })

  if (b.op === 'join') {
    const list = await players(store, b.id)
    if (meta.ended || meta.i !== -1 || list.length >= meta.max) return ok({ closed: true })
    const pid = token(16)
    await store.setJSON(`${b.id}/p/${pid}`, { name: clean(b.name), at: Date.now() })
    await store.setJSON(`${b.id}/s/${pid}`, seenList(b.seen))
    return ok({ id: b.id, pid })
  }

  if (!okId(b.pid)) return ok({ error: 'bad player' }, 400)
  const me = await store.get(`${b.id}/p/${b.pid}`, { type: 'json' })
  if (!me) return ok({ closed: true })
  const isHost = b.pid === meta.host

  if (b.op === 'say' && ['with someone', 'NYE'].includes(meta.mode)) {
    const t = String(b.t || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 200)
    if (t) {
      const list = await players(store, b.id), n = list.findIndex(p => p.pid === b.pid) + 1
      const chat = await store.get(`${b.id}/chat`, { type: 'json' }) || []
      const to = meta.mode === 'NYE' && Number.isInteger(b.to) && b.to > 0 && b.to <= list.length && b.to !== n ? b.to : 0
      chat.push([n, t, (chat[chat.length - 1]?.[2] || 0) + 1, to])
      await store.setJSON(`${b.id}/chat`, chat.slice(-80))
    }
  }
  // with someone: either player can move things on; everywhere else it's the host
  if (b.op === 'next' && (isHost || ['with someone', 'NYE'].includes(meta.mode)) && !meta.ended && !(meta.mode === 'NYE' && (meta.i + 1) % 10 === 0)) {
    const list = await players(store, b.id)
    const res = meta.i >= 0 ? await result(store, b.id, meta, list) : null
    const ready = meta.i === -1 && list.length > (meta.max === 2 || ['wild', 'unhinged', 'ridiculous'].includes(meta.mode) ? 1 : 2)
    // with someone deals straight away; the first pick comes after about five questions
    if (meta.mode === 'with someone' && res?.answers && pickDue(meta)) {}
    else if (ready || res?.answers) {
      // at the start, chains nobody in the room has seen go first; chains stay whole
      if (meta.i === -1) {
        const { blobs } = await store.list({ prefix: b.id + '/s/' })
        const union = new Set((await Promise.all(blobs.map(x => store.get(x.key, { type: 'json' })))).flat().filter(Boolean))
        if (union.size) {
          const groups = []
          for (const q of meta.deck) { const g = groups[groups.length - 1]; if (g && g.c === q[2]) g.qs.push(q); else groups.push({ c: q[2], qs: [q] }) }
          const fresh = groups.filter(g => !g.qs.some(q => union.has(qid(q[1]))))
          meta.deck = fresh.concat(groups.filter(g => !fresh.includes(g))).flatMap(g => g.qs)
        }
      }
      if (meta.i + 1 < limit(meta)) { deal(meta, res); meta.since = (meta.since || 0) + 1; await store.setJSON(`${b.id}/meta`, meta) }
    }
  }
  // after dark and unhinged: anyone can shuffle the question everyone's looking at, until it's been answered
  if (b.op === 'shuffle' && ['after dark', 'with someone', 'unhinged', 'ridiculous', 'wild', 'NYE'].includes(meta.mode) && meta.i >= 0 && meta.i + 1 < meta.deck.length && (b.k ?? 0) === (meta.k || 0)) {
    const list = await players(store, b.id)
    const res = await result(store, b.id, meta, list)
    if (!res?.answers) {
      const j = meta.i + 1 + Math.floor(Math.random() * (meta.deck.length - meta.i - 1))
      ;[meta.deck[meta.i], meta.deck[j]] = [meta.deck[j], meta.deck[meta.i]]
      meta.k = (meta.k || 0) + 1
      const { blobs } = await store.list({ prefix: `${b.id}/v/${meta.i}/` })
      await Promise.all(blobs.map(x => store.delete(x.key)))
      await store.setJSON(`${b.id}/meta`, meta)
    }
  }
  // with someone: at the end of each chain, players take turns choosing the next category
  // the picker sees the question first: send it, shuffle for another from the same category, or pick again
  if (['send', 'reshuffle', 'repick'].includes(b.op) && meta.mode === 'with someone' && meta.preview) {
    const list = await players(store, b.id), d = meta.deck, i = meta.i
    if (list.findIndex(p => p.pid === b.pid) === (meta.turn || 0) % list.length) {
      if (b.op === 'send') { meta.preview = false; meta.turn = (meta.turn || 0) + 1; meta.i++ }
      if (b.op === 'repick') meta.preview = false
      if (b.op === 'reshuffle') {
        let s = i + 2; while (s < d.length && d[s][2] === d[i + 1][2]) s++
        let j = s; while (j < d.length && !(d[j][0] === d[i + 1][0] && d[j][2] !== d[j - 1][2])) j++
        if (j < d.length) {
          let e = j + 1; while (e < d.length && d[e][2] === d[j][2]) e++
          const group = d.splice(j, e - j), old = d.splice(i + 1, s - i - 1)
          d.splice(i + 1, 0, ...group); d.push(...old)
        }
      }
      await store.setJSON(`${b.id}/meta`, meta)
    }
  }
  // the pick deals straight away, to both phones at once: one chain from that category, then whatever the shuffled deck throws up
  if (b.op === 'pick' && meta.mode === 'with someone' && typeof b.cat === 'string') {
    const list = await players(store, b.id), res = meta.i >= 0 ? await result(store, b.id, meta, list) : null, d = meta.deck, i = meta.i
    const me = list.findIndex(p => p.pid === b.pid)
    if ((i === -1 ? meta.started : res?.answers && pickDue(meta)) && d[i + 1] && me === (meta.turn || 0) % list.length) {
      let at = i + 1
      for (let n = 0; n < 1; n++) {
        let j = at
        while (j < d.length && !(d[j][0] === b.cat && (j === at || d[j][2] !== d[j - 1][2]))) j++
        if (j >= d.length) break
        let e = j + 1; while (e < d.length && d[e][2] === d[j][2]) e++
        const group = d.splice(j, e - j); d.splice(at, 0, ...group); at += group.length
      }
      meta.preview = false; meta.turn = (meta.turn || 0) + 1; meta.i++; meta.since = 1
      await store.setJSON(`${b.id}/meta`, meta)
    }
  }
  // NYE: before every round of ten, the next player in turn rolls; the dice pick the category, hotter as the night goes on
  if (b.op === 'roll' && meta.mode === 'NYE' && !meta.ended && (meta.i + 1) % 10 === 0 && meta.i + 1 < limit(meta)) {
    const list = await players(store, b.id), me = list.findIndex(p => p.pid === b.pid), round = (meta.i + 1) / 10
    const res = meta.i >= 0 ? await result(store, b.id, meta, list) : null
    if (me === round % list.length && (meta.i === -1 ? list.length > 1 : res?.answers)) {
      const d = meta.deck, i = meta.i, top = round < 2 ? 2 : round < 5 ? 3 : 4
      const cats = [...new Set(d.slice(i + 1).map(q => q[0]))].filter(c => c !== 'say it' && (meta.tiers?.[c] || 1) <= top)
      const weighted = cats.flatMap(c => Array((meta.tiers?.[c] || 1) ** 2).fill(c))
      const cat = weighted[Math.floor(Math.random() * weighted.length)]
      if (cat) {
        let at = i + 1
        for (let n = 0; n < 2; n++) {
          let j = at
          while (j < d.length && !(d[j][0] === cat && (j === at || d[j][2] !== d[j - 1][2]))) j++
          if (j >= d.length) break
          let e = j + 1; while (e < d.length && d[e][2] === d[j][2]) e++
          const group = d.splice(j, e - j); d.splice(at, 0, ...group); at += group.length
        }
      }
      meta.roll = { who: me + 1, cat: cat || d[i + 1][0], n: (meta.roll?.n || 0) + 1 }
      deal(meta, res); meta.since = 1
      await store.setJSON(`${b.id}/meta`, meta)
    }
  }
  if (b.op === 'vote' && meta.i === b.i && (b.k ?? 0) === (meta.k || 0) && Number.isInteger(b.v) && b.v >= 0 && b.v < 6) {
    await store.setJSON(`${b.id}/v/${meta.i}/${b.pid}`, { v: b.v, g: Number.isInteger(b.g) && b.g >= 0 && b.g < 6 ? b.g : null, t: String(b.t || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120) })
  }
  // typed rounds: everyone votes for one answer that isn't theirs
  if (b.op === 'fav' && meta.i === b.i && Number.isInteger(b.n) && b.n >= 0 && b.n <= 10) {
    const list = await players(store, b.id), mine = list.findIndex(p => p.pid === b.pid) + 1
    if (b.n !== mine) await store.setJSON(`${b.id}/f/${meta.i}/${b.pid}`, b.n)
  }
  if (b.op === 'leave') {
    if (isHost) { meta.ended = true; await store.setJSON(`${b.id}/meta`, meta) }
    else if (meta.i === -1) await store.delete(`${b.id}/p/${b.pid}`)
    else { meta.broken = true; await store.setJSON(`${b.id}/meta`, meta) }
    return ok({ left: true })
  }

  // every op answers with the room as it now stands
  const list = await players(store, b.id)
  const number = list.findIndex(p => p.pid === b.pid) + 1
  const out = { mode: meta.mode, ended: meta.ended, broken: meta.broken, host: isHost, number, names: list.map(p => p.name || ''), i: meta.i, k: meta.k || 0, total: limit(meta) }
  if (meta.i >= 0) {
    const [label, text] = meta.deck[meta.i]
    out.q = { label, text }
    out.result = await result(store, b.id, meta, list)
    if (text.endsWith('::type') && list.length > 2 && out.result?.answers) {
      const { blobs } = await store.list({ prefix: `${b.id}/f/${meta.i}/` })
      out.fav = { got: blobs.length }
      if (blobs.length >= list.length) {
        const tally = list.map(() => 0)
        for (const x of blobs) { const n = await store.get(x.key, { type: 'json' }); if (n >= 1 && n <= list.length) tally[n - 1]++ }
        out.fav.tally = tally
      }
    }

  }
  // whose turn it is to pick, and what's left to pick from
  const d = meta.deck, i = meta.i
  if (meta.mode === 'with someone' && !meta.ended && d[i + 1] && (i === -1 ? meta.started : out.result?.answers && pickDue(meta)))
    out.pick = { who: (meta.turn || 0) % list.length + 1, cats: [...new Set(d.slice(i + 1).map(q => q[0]))].slice(0, 30) }
  if (meta.mode === 'with someone') out.chat = (await store.get(`${b.id}/chat`, { type: 'json' }) || []).slice(-20)
  if (meta.mode === 'NYE') {
    out.chat = (await store.get(`${b.id}/chat`, { type: 'json' }) || []).filter(m => !m[3] || m[3] === number || m[0] === number).slice(-20)
    if (meta.roll) out.roll = meta.roll
  }
  return ok(out)
}

export const config = { path: '/api/room' }
