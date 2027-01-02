// The gate: the dark with an ember in the middle, between the book and a story. The book ends in it, the story begins in it, and the way home too.
// All three draw it from the same numbers ("dusk" and "ember" in engine/arrive.json), so that nobody sees where one page ends and the next begins.
const strong = (ember, r) => ember.reduce((s, [a, far]) => s + a * Math.exp(-r * r / far / far), 0)
/** As the background of an element that fills the screen. The distance from the middle is counted in the longer side of the screen. */
export const gateCss = (light, { dusk, ember }) => `radial-gradient(circle 60vmax at 50% 50%,${Array.from({ length: 31 }, (_, i) => `${light}${Math.round(255 * (i === 30 ? 0 : strong(ember, i / 50))).toString(16).padStart(2, '0')} ${+(i / .3).toFixed(1)}%`).join()}) ${dusk}`
/** As a colour in a shader. light: the colour as the screen shows it, r: the distance from the middle. */
export const gateGlsl = ({ dusk, ember }) => `vec3 gate(vec3 light,float r){return mix(vec3(${[1, 3, 5].map(i => (parseInt(dusk.slice(i, i + 2), 16) / 255).toFixed(4))}),light,${ember.map(([a, far]) => `${a.toFixed(3)}*exp(-r*r/${(far * far).toFixed(6)})`).join('+')});}`
/** The dark that burns open from the middle. go: 0 (closed) to 1 (gone). The book closes with the same soot, in its own last shader. */
export const gateOpens = D => `precision highp float;uniform vec2 size,seed;uniform vec3 light;uniform float go,time;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
${gateGlsl(D)}
void main(){vec2 g=(gl_FragCoord.xy-size*.5)/max(size.x,size.y);float r=length(g);vec2 q=g*6.+seed,w=vec2(fbm(q+time*.22),fbm(q+4.7-time*.19))-.47;float n=smoothstep(.2,.74,fbm(q*1.2+w*2.6)),t=go*1.62-min(1.,r*1.75)*.62-n*.62;
float dark=1.-smoothstep(0.,.36,t),e=exp(-(t-.16)*(t-.16)*300.)*smoothstep(.35,.8,ns(g*19.+w*6.))*.85*smoothstep(0.,.1,go)*smoothstep(1.,.8,go);gl_FragColor=vec4(gate(light,r)*dark+mix(light,vec3(1.,.47,.16),.3)*e,max(dark,e*.7));}`
