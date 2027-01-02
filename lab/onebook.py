import re,json,base64,sys
d='build/portfolio/'; b64=lambda f:base64.b64encode(open(f,'rb').read()).decode(); rd=lambda f:open(d+f).read()
h=rd('index.html').replace('fonts/marcellus.woff2','data:font/woff2;base64,'+b64(d+'fonts/marcellus.woff2'))
h=re.sub(r'<meta (property|name)="(og:|keywords)[^>]*>\n?','',h)
data={n:json.loads(rd(f'data/{n}.json')) for n in('book','sound','orbs','room','device')}; data['first']=json.load(open('dist/data/first.json')); data['arrive']=json.loads(rd('spell/arrive.json'))
NM=lambda q:'M_'+re.sub(r'\W','_',P.normpath(q)[:-3])
import os.path as P
done=[]; js=''
def mod(f):
    global js
    if f in done: return
    done.append(f); t=rd(f); need=''
    for what,src in re.findall(r"^import (.*?) from '(.*?)'$",t,flags=re.M):
        q=P.normpath(P.join(P.dirname(f),src)); mod(q); name=NM(q); need+='const '+(what.split(' as ')[1] if what.startswith('*') else re.sub(r'(\w+) as (\w+)',r'\1:\2',what))+'='+name+';'
    ex=re.findall(r'^export (?:async )?(?:const |function\* |function )(\w+)',t,flags=re.M)
    for l in re.findall(r'^export const (.*)$',t,flags=re.M): ex+=[x for x in re.findall(r', (\w+) = ',l) if x.isupper() and len(x)>1]
    more=''
    for src in re.findall(r"^export \* from '(.*?)'$",t,flags=re.M): q=P.normpath(P.join(P.dirname(f),src)); mod(q); more+=',...'+NM(q)
    t=re.sub(r"^export \* from .*$",'',t,flags=re.M)
    t=re.sub(r"^import .*$",'',t,flags=re.M); t=re.sub(r'^export ','',t,flags=re.M)
    js+=f'const {NM(f)}=(()=>{{{need}\n{t}\nreturn {{{",".join(dict.fromkeys(ex))}{more}}}}})();\n'
mod('book/meter.js'); mod('book/main.js'); assert js.count("import('./meter.js')")==1; js=js.replace("import('./meter.js')",'Promise.resolve(M_book_meter)')
js='const DATA='+json.dumps(data)+';const fetch=async(u,o)=>DATA[u.split("/").pop().slice(0,-5)]?{json:async()=>DATA[u.split("/").pop().slice(0,-5)]}:window.fetch(u,o);\n'+js+'window.BOOK=M_book_main;'
a="file === 'index.html' ? base.href : "; assert js.count(a)==1; js=js.replace(a,'')
js=js.replace('sessionStorage','STORE')
covers={w:'data:image/jpeg;base64,'+b64(f'{d}covers/{w}.jpg') for w in re.findall(r'"id":"([\w-]+)"',h)}
h=h.replace("src:`covers/${w.id}.jpg`","src:w.cover")
h=h.replace("href:w.id+'/'","href:SITE+w.id+'/'").replace('sessionStorage','STORE').replace("src:'three.min.js',onload:ok,onerror:no","textContent:'0'").replace("document.head.append(Object.assign(document.createElement('script'),{textContent:'0'}))","ok()").replace("await import('./book/main.js')","window.BOOK")
three=rd('three.min.js').replace('</script','<\\/script')
pre="<script>window.SITE='https://concepts.rayoreher.workers.dev/';const COVERS="+json.dumps(covers)+"</script>"
h,n=re.subn(r'for\(const \[rel,as,list\] of \[\[.*?\]\]\]\)','for(const [rel,as,list] of [])',h,count=1); assert n==1
h=h.replace('<script>/* before anything','<script>const STORE=(()=>{const m={};return{getItem:k=>m[k]??null,setItem:(k,v)=>m[k]=v,removeItem:k=>delete m[k]}})();/* before anything',1)
i=h.rindex('<script>\n{'); body=h[i:].replace('\nconst $=','\nfor(const w of WORKS)w.cover=COVERS[w.id]\nconst $=',1)
h=h[:i]+'<script>'+three+'</script>'+pre+'<script>'+js.replace('</script','<\\/script')+'</script>'+body
open(sys.argv[1],'w').write(h); print(len(h)//1000,'KB', 'sessionStorage' in h, 'three.min.js' in h)
