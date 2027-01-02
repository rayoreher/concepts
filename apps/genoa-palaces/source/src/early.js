// Runs in the head of the page, before the large script has even arrived: sets the workers to work on the opening.
const MAIL={},mail=k=>MAIL[k]??=(()=>{const o={};o.p=new Promise((a,b)=>{o.ok=a;o.no=b});return o})();
const fail=e=>{console.error(e);const w=document.querySelector('#w');if(w)w.textContent='The street could not be painted. Please load the page again.'};
const get=async n=>{for(let i=0;;i++)try{const r=await fetch(n);if(!r.ok)throw Error(n+' '+r.status);return await r.arrayBuffer()}catch(e){if(i>2){fail(e);throw e}await new Promise(r=>setTimeout(r,600*(i+1)))}},bin=n=>get(n+'.bin');
// the workers' script is fetched once and shared by all of them
const code=get('work.js').then(b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'})));code.catch(()=>{});
const hand=last=>{const w=code.then(u=>{const w=new Worker(u);w.onmessage=({data:d})=>{const k=d.job+(d.part??'');if(d.bad)fail(d.bad);else mail(k).ok(d);if(k===last||d.bad)w.terminate()};w.onerror=e=>fail(e.message??e);return w});return {postMessage:(m,t)=>{w.then(w=>w.postMessage(m,t??[])).catch(fail)}}};
window.EARLY={mail,hand,fail};
const a=hand('street1'),b=hand('town1'),b2=hand('town0b'),c=hand('folk0'),d=hand('land'),until=.7;d.postMessage({job:'land',small:Math.min(innerWidth,innerHeight)<600});
bin('clay').then(raw=>{/* a copy for each: a list that has been handed over is gone here */for(const [w,half] of [[b,0],[b2,1]]){const own=raw.slice(0);w.postMessage({job:'town',until,raw:own,half},[own])}a.postMessage({job:'street',until,raw},[raw])}).catch(()=>{});bin('folk0').then(raw=>c.postMessage({job:'folk',part:0,raw},[raw])).catch(()=>{});
