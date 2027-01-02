// The other half of the spell. The book is gone, and the story is not built yet: you fly through the signs of its spell until it is.
// tools/build.mjs writes this into the top of each page, so that it is the first thing drawn. Only opacity and transform move here:
// the browser can go on moving those by itself while the page is busy building. It shows only to those who come from the book.
if ((window.name === 'concepts-book' || document.referrer === new URL('../', location.href).href) && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }), from = performance.now(), { light, runes, sigil, D } = STORY, late = performance.now()
  host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147482000;pointer-events:none;contain:strict'; host.setAttribute('aria-hidden', 'true')
  const ring = i => `<svg class="ring" viewBox="-100 -100 200 200" style="animation-delay:${-i * D.seconds / D.rings}s;--turn:${i % 2 ? -50 : 70}deg">${i % 2 ? runes : `<circle r="92"/><circle r="86" stroke-dasharray="2 7" stroke-width="5"/><path d="${Array.from({ length: 6 + i % 4 }, (_, k, n = 6 + i % 4) => (k ? 'L' : 'M') + [0, 1].map(c => (84 * [Math.sin, Math.cos][c](k * 2 * (n % 2 ? (n - 1) / 2 : n / 2 - 1) * Math.PI / n)).toFixed(1))).join('')}Z"/>`}</svg>`
  root.innerHTML = `<style>*{position:absolute}.all{inset:0;overflow:hidden;background:#04080b;color:${light}}
.deep{left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax;background:radial-gradient(circle,#fff,${light} 2.5%,${light}66 9%,${light}1f 24%,#04080b00 50%);animation:beat 1.7s ease-in-out infinite alternate}
.rays{left:50%;top:50%;width:160vmax;height:160vmax;margin:-80vmax;opacity:0;background:repeating-conic-gradient(${light}00 0 3deg,${light}55 3.6deg,${light}00 4.1deg 7deg,${light}33 7.3deg,${light}00 7.7deg 12deg);-webkit-mask:radial-gradient(circle,#0000 6%,#000 40%);mask:radial-gradient(circle,#0000 6%,#000 40%);animation:rush 1.9s ease-in infinite}.rays+.rays{animation-delay:-.95s}
.ring{left:50%;top:50%;width:70vmin;height:70vmin;margin:-35vmin;opacity:0;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;will-change:transform,opacity;animation:fly ${D.seconds}s cubic-bezier(.72,.02,.93,.42) infinite}
.sigil{left:50%;top:50%;width:15vmin;height:15vmin;margin:-7.5vmin;color:#fff;animation:beat 1.1s ease-in-out infinite alternate}.sigil svg{width:100%;height:100%}
.flash{inset:0;background:${light};animation:fade ${D.flash}s ease-out both}.flash::before{content:"";position:absolute;inset:0;background:#ffffff8c}
p{left:0;right:0;bottom:max(34px,env(safe-area-inset-bottom));margin:0;padding:0 24px;text-align:center;font:20px/1.3 Marcellus,Georgia,serif;color:#fff;text-shadow:0 0 14px ${light},0 1px 4px #000;opacity:0;transition:opacity 1s}
@keyframes fly{0%{transform:scale(.05);opacity:0}30%{opacity:.5}80%{opacity:.95}100%{transform:scale(5) rotate(var(--turn));opacity:0}}@keyframes rush{0%{transform:scale(.6);opacity:0}50%{opacity:.8}100%{transform:scale(1.7) rotate(6deg);opacity:0}}@keyframes beat{from{transform:scale(.86);opacity:.8}to{transform:scale(1.1);opacity:1}}@keyframes fade{from{opacity:1}to{opacity:0}}</style>
<div class="all"><div class="deep"></div><div class="rays"></div><div class="rays"></div>${Array.from({ length: D.rings }, (_, i) => ring(i)).join('')}<div class="sigil">${sigil}</div><p></p></div><div class="flash"></div>`
  document.body.append(host)
  const $ = q => root.querySelector(q), is = () => { try { return !!READY() } catch { return false } }; let since = 0, calm = 0, was = from
  // ready is not enough: the first pictures of a story are slow, so the light goes when they come quickly, or after a while
  const look = now => { const gap = now - was; was = now; if (!since && is()) since = now; calm = since && gap < 90 ? calm + 1 : 0
    if (now - from > D.slow * 1000) { $('p').textContent = D.words; $('p').style.opacity = 1 }
    if (now - from > D.flash * 1000 && (calm > 4 || since && now - since > D.calm * 1000) || now - from > D.give * 1000) end(); else requestAnimationFrame(look) }
  // whoever is still scrolling the spell must not scroll the story behind it
  const hold = e => { if (e.type !== 'keydown' || /^(Arrow|Page|Home|End| )/.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation() } }, KINDS = ['wheel', 'touchmove', 'keydown']; for (const k of KINDS) addEventListener(k, hold, { passive: false, capture: true })
  const end = () => { for (const k of KINDS) removeEventListener(k, hold, { capture: true }); const f = $('.flash'); f.style.animation = 'none'; f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-in', fill: 'forwards' }).finished.then(() => { $('.all').remove(); document.documentElement.dataset.arrived = Math.round(performance.now() - late); return f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, easing: 'ease-out', fill: 'forwards' }).finished }).then(() => host.remove()) }
  requestAnimationFrame(look)
}
