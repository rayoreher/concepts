// Shared measures. One unit is the height of a grown person.
export const YEARS=[1826,1858,1884,1907,1952,1989,2012,2026];
export const STEP=10, EDGE=-.55, FACE=-3.1, CUT=2.7, BED=-2.15, LOW=-1.2, OPEN=54, SEA=86, F=1.25;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
export const ease=(x,a=0,b=1)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const hash=(...n)=>{let h=2166136261;for(const v of n){h=Math.imul(h^Math.round(v*1000),16777619);h^=h>>>13}h=Math.imul(h,0x5bd1e995);return((h^h>>>15)>>>0)/4294967296};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
