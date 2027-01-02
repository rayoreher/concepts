import test from 'node:test';import assert from 'node:assert/strict';import {playhead,step,past} from '../base/playhead.js';
const END=19.7;
/** The old calculation, word for word from main.js of 2 January 2027 (8e9828b), with the page replaced by a number. */
function old(){let s=0,LOCK=null,pin=null;const INS=[[4.3,8,'a'],[12.3,14.75,'b']];return {get s(){return s},get lock(){return LOCK},f({dt,want,CAP,fit,calm}){pin=null;
  const hold=q=>{for(const [a,b,n] of INS){if(fit[n])continue;if(s<=a+.001&&q>a)q=a;else if(s>=b-.001&&q<b)q=b}return q};
  const pause=(want,q,dt)=>{if(!LOCK){if(Math.abs(want-q)>.04&&Math.abs(s-q)<.05)LOCK={q,cap:q===CAP&&want>CAP,dir:Math.sign(want-q),t:0};else return q}const L=LOCK;L.t+=dt;pin=L.q;const on=L.q+L.dir*.06,free=L.cap?CAP>=Math.min(END,on):hold(on)===on;if(free&&L.t>.9){LOCK=null;pin=L.q+L.dir*.05}return L.q};
  let aim=hold(Math.min(CAP,want));aim=pause(want,aim,dt);const g=(aim-s)*(1-Math.exp(-dt*5));s=calm?aim:s+Math.max(-1.2*dt,Math.min(1.2*dt,g));if(Math.abs(aim-s)<1e-4)s=aim;return pin}}}
const rnd=seed=>()=>(seed=seed*16807%2147483647)/2147483647;
test('the same numbers as before, over 400 random visits',()=>{let stops=0,frames=0;for(let v=1;v<=400;v++){const r=rnd(v*7919),O=old(),h=playhead(),calm=v%10===0,fit={a:false,b:false},due={a:r()*40,b:r()*70},hz=[30,60,120,15][v%4];let want=0,t=0,cap=.6;
  for(let i=0;i<hz*45;i++){const dt=Math.min(.1,(.7+.6*r())/hz);t+=dt;cap=t<1.5?.6:t<4?2.4:t<7?5:END;fit.a=t>due.a;fit.b=t>due.b;if(r()<.02)want+=(r()-.3)*12;else if(r()<.001)want=r()<.5?0:END;want=Math.max(0,Math.min(END,want));
    const pin=O.f({dt,want,CAP:cap,fit,calm}),q=step(h,{dt,want,end:END,limit:cap,gates:[{from:4.3,to:8,open:fit.a},{from:12.3,to:14.75,open:fit.b}],calm});
    assert.equal(h.at,O.s);assert.equal(q.pin,pin);assert.equal(!!h.lock,!!O.lock);if(q.began)stops++;frames++;if(pin!==null)want=pin}}
  assert.ok(stops>400,'the visits must meet many stops');console.log(frames+' frames, '+stops+' stops')});
test('however hard one pushes, it never goes faster than it may and never past the goal',()=>{const h=playhead();let p=0;for(let i=0;i<4000;i++){step(h,{dt:1/60,want:END,end:END});assert.ok(h.at-p<=1.2/60+1e-9&&h.at<=END);p=h.at}assert.equal(h.at,END)});
test('one huge jump does not leap over a room that is not ready',()=>{const g=[{from:4.3,to:8,open:false}],h=playhead(4);for(let i=0;i<600;i++)step(h,{dt:.1,want:END,end:END,gates:g});assert.equal(h.at,4.3);assert.ok(h.lock);const b=playhead(9);for(let i=0;i<600;i++)step(b,{dt:.1,want:0,end:END,gates:g});assert.equal(b.at,8)});
test('a room that never comes: it says so, and one can walk past it',()=>{const g=[{from:4.3,to:8,open:false}],h=playhead(4.3);let late=false;for(let i=0;i<300;i++)late=step(h,{dt:.1,want:5,end:END,gates:g}).late;assert.ok(late);assert.equal(h.at,4.3);assert.equal(past(h,g),8);assert.equal(h.lock,null);const b=playhead(8);for(let i=0;i<5;i++)step(b,{dt:.1,want:5,end:END,gates:g});assert.equal(past(b,g),4.3)});
test('nothing is stopped while something else holds the visitor',()=>{const h=playhead(4.3);step(h,{dt:.1,want:9,end:END,gates:[{from:4.3,to:8,open:false}],busy:true});assert.equal(h.lock,null);assert.equal(h.at,4.3)});
