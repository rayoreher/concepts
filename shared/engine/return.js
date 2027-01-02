// The way back to the book: the eye from its cover sits in a corner of every story. tools/build.mjs puts this in each page.
// It sleeps until you come near. Touch it, or scroll up past the very beginning, and it takes you back to the page you came from.
{
  const me = document.currentScript, light = me.dataset.light || '#ffd08a', framed = window.name === 'concepts-book', home = new URL('../', location.href).href, calm = matchMedia('(prefers-reduced-motion:reduce)').matches
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }), lids = Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 0L34-9 34 22 6 9z" fill="hsl(28 14% ${9 + (i * 5) % 9}%)" stroke="#8a5a2c" stroke-width=".7"/>`).join('')
  host.style.cssText = 'all:initial;position:fixed;z-index:2147483000;top:max(8px,env(safe-area-inset-top));right:' + (me.dataset.right || 10) + 'px'
  root.innerHTML = `<style>button{all:unset;display:flex;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent;height:48px}svg{width:48px;height:48px;flex:none;filter:drop-shadow(0 2px 5px #0009);opacity:.86;transition:opacity .3s,transform .4s}button:hover svg,button:focus-visible svg{opacity:1;transform:scale(1.12)}span{font:17px/1.2 Marcellus,Georgia,serif;color:#fff;text-shadow:0 1px 4px #000,0 0 12px #000;padding-right:10px;opacity:0;transform:translateX(8px);transition:.35s;pointer-events:none;white-space:nowrap;position:absolute;right:50px}button:hover span,button:focus-visible span,.wide span{opacity:1;transform:none}#lids path{transition:none}.flood{position:fixed;inset:0;pointer-events:none;background:${me.dataset.gate || '#04080b'}}</style>
<button type="button" aria-label="Back to the book"><span>Back to the book</span><svg viewBox="-32 -32 64 64" aria-hidden="true"><defs><clipPath id="c"><circle r="22"/></clipPath><radialGradient id="g"><stop offset=".25" stop-color="#04080b"/><stop offset=".34" stop-color="${light}"/><stop offset=".8" stop-color="${light}" stop-opacity=".45"/><stop offset="1" stop-color="#0a1216"/></radialGradient></defs><circle r="29" fill="#1b1512" stroke="#b07f3c" stroke-width="3"/><circle r="24.5" fill="none" stroke="#5a3a1c" stroke-width="2.4" stroke-dasharray="3 2.1"/><g clip-path="url(#c)"><circle r="22" fill="#060b0e"/><g id="iris"><circle r="17" fill="url(#g)"/><circle r="12" fill="none" stroke="#04080b" stroke-opacity=".5" stroke-width="5" stroke-dasharray=".8 1.7"/><circle cx="-5" cy="-6" r="2.2" fill="#fff" opacity=".85"/></g><g id="lids">${lids}</g></g></svg></button>`
  const $ = q => root.querySelector(q), b = $('button'), leaves = [...root.querySelectorAll('#lids path')]
  let open = .34, want = .34, at = [0, 0], to = [0, 0], pull = 0, last = 0, busy = false, run = 0
  const draw = () => { // the lids are eight blades around a hole; `open` is how wide it is
    leaves.forEach((p, i) => { const a = i * 45, r = 24 * open; p.setAttribute('transform', `rotate(${a + open * 62}) translate(${r} ${-r * .28})`) }); $('#iris').setAttribute('transform', `translate(${at[0]} ${at[1]})`)
  }
  const step = () => { const d = Math.max(Math.abs(want - open) * 20, Math.abs(to[0] - at[0]), Math.abs(to[1] - at[1])); open += (want - open) * .16; at = at.map((v, i) => v + (to[i] - v) * .16); draw(); run = d > .05 ? requestAnimationFrame(step) : 0 }, stir = () => { run ||= requestAnimationFrame(step) }
  /** The dark closes over the story, and an ember stays in the middle: the gate of engine/gate.js, where the book takes over. */
  const flood = () => { const f = document.createElement('div'); f.className = 'flood'; root.prepend(f); b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm ? 1 : 650, delay: calm ? 0 : 200, easing: 'ease-in-out', fill: 'both' }); return f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 1 : 900, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'both' }).finished }
  async function back() {
    if (busy) return; busy = true; want = 1; stir()
    await Promise.race([new Promise(r => setTimeout(r, 1400)), flood()])
    if (framed) return parent.postMessage('concepts:back', '*')
    const was = window.navigation?.entries?.().filter(e => e.url === home).at(-1); was ? navigation.traverseTo(was.key) : location.href = home
  }
  b.onclick = back; for (const e of ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown']) host.addEventListener(e, x => x.stopPropagation(), { passive: true })
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || busy) return; const q = b.getBoundingClientRect(), x = e.clientX - q.right + 24, y = e.clientY - q.top - 24, d = Math.hypot(x, y); to = [x, y].map(v => v / (d + 60) * 7); want = Math.max(.34, Math.min(1, 1.15 - d / 420)); stir() }, { passive: true })
  // scrolling in reverse: where the page cannot go further up, the eye opens, and then it has you
  addEventListener('wheel', e => { const top = document.documentElement.scrollHeight > innerHeight * 2 && scrollY <= 0, now = e.timeStamp; if (!top || e.deltaY > 0) pull = 0; else pull = (now - last > 500 ? 0 : pull) + Math.min(120, -e.deltaY * (e.deltaMode ? 30 : 1)); last = now; if (pull > 500) { want = Math.min(1, .34 + pull / 2600); b.classList.add('wide'); stir() } else if (b.classList.contains('wide')) { b.classList.remove('wide'); want = .34; stir() } if (pull > 2200) back() }, { passive: true })
  addEventListener('pageshow', e => { if (e.persisted) { busy = false; root.querySelectorAll('.flood').forEach(f => f.remove()); b.getAnimations().forEach(a => a.cancel()); want = .34; stir() } })
  document.body.append(host); draw()
}
