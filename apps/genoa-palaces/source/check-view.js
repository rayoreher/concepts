// Is a house missing that one could see, so that it pops up a moment later? main.js leaves away what it believes to be hidden. Here every picture is painted twice, as it is and with every house of that year, and compared.
// It needs a real graphics card: serve out/film, open cold.html and type: (await import('./check-view.js')).default()   Gives the places where more than .05 % of the picture differs.
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/** parts: [number of a house that must be there first or 0, its time, from, to, step] */
export default async function check(parts=[[9,3.6,4.3,7.8,.06],[18,6.9,12.9,14.8,.05],[0,0,2,4.3,.1],[0,0,7.8,12.9,.1],[0,0,14.8,20,.1]],max=.05){
  await window.__whole;let all=false,n=0;const bad=[],L=[],g=__rd.getContext();__sc.children.filter(q=>q.children?.length>30&&q.children[0].userData.t).forEach(q=>L.push(...q.children));
  for(const m of L){let v=m.visible;Object.defineProperty(m,'visible',{configurable:true,get:()=>all?__u()>m.userData.t[0]&&__u()<m.userData.t[1]:v,set:x=>{v=x}})}
  const look=()=>{const w=g.drawingBufferWidth,h=g.drawingBufferHeight,b=new Uint8Array(w*h*4);g.bindFramebuffer(g.FRAMEBUFFER,null);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,b);return b};
  for(const [house,u,a,b,st] of parts){if(house)await __room(house,u);for(let i=0;i<20&&__coming();i++)await wait(150);
    for(let s=a;s<b;s+=st,n++){all=false;/* twice, so that doors and rooms have found their place */__shot(s,7,0);__shot(s,7,0);const p=look();all=true;__shot(s,7,0);const q=look();all=false;let d=0,sum=0;for(let i=0;i<p.length;i+=16){sum+=p[i];if(Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2])>45)d++}if(!sum)throw Error('nothing was painted at '+s);d*=1600/p.length;if(d>max)bad.push([+s.toFixed(2),+d.toFixed(2)]);await wait(0)}}
  return {pictures:n,bad}}
