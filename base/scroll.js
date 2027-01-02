// The page's own scroll as a hand on the playhead. It reads where the visitor has scrolled to, and holds the page still while the playhead stops.
export function scroller(end){
  const long=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight),y=q=>q/end*long();let held=false;
  for(const n of ['wheel','touchmove'])addEventListener(n,e=>{if(held&&e.cancelable)e.preventDefault()},{passive:false});
  addEventListener('keydown',e=>{if(held&&(/^(Arrow|Page|Home|End)/.test(e.key)||e.key===' '&&!e.target.closest?.('button')))e.preventDefault()});
  return {y,want:()=>Math.max(0,Math.min(1,scrollY/long()))*end,to:q=>scrollTo(0,y(q)),pin:q=>{if(Math.abs(scrollY-y(q))>1)scrollTo(0,y(q))},hold:v=>{held=v},/** the page must not go past q */upTo:q=>{if(scrollY>y(q))scrollTo(0,y(q))}}}
