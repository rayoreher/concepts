# python3 lab/preview.py OUT   after `npm run build`: packs the book into OUT/index.html, with the stories next to it, for a private preview
import subprocess,os,shutil,sys
P=sys.argv[1].rstrip('/')+'/'; out=P+'index.html'; os.makedirs(P) # OUT must be a new folder
subprocess.run(['python3',os.path.join(os.path.dirname(__file__),'onebook.py'),out],check=True); s=open(out).read()
def r(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
# in this preview a story opens over the book, in a frame, because the viewer may not go to another address
r("window.SITE='https://concepts.rayoreher.workers.dev/'","window.SITE=''")
r('</body>','''<style>#story{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:50;background:none;display:block!important}</style>
</body>''')
k=s.index('<script>'); s=s[:k]+'''<script>window.SPEED=1;{let f,home;window.LEAVE=(url,back)=>{f?.remove();f=document.createElement('iframe');f.id='story';f.name='concepts-book';f.title='The story';f.allow='autoplay; fullscreen';f.src=url+'index.html';document.body.append(f);f.focus();home=back;window.theBook?.stop()}
addEventListener('message',e=>{if(!f||e.source!==f.contentWindow||e.data!=='concepts:back')return;f.remove();f=null;if(document.body.classList.contains('book')&&window.theBook){theBook.again();home?.()}})
document.addEventListener('click',e=>{const a=e.target.closest?.('a.work');if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();LEAVE(a.getAttribute('href'))}})}</script>
'''+s[k:]
open(out,'w').write(s); print(len(s)//1000,'KB')
import json
for a in json.load(open('release/site.json'))['apps']: shutil.copytree('dist/'+a,P+a)
subprocess.run(f'find {P} -type f | wc -l; du -sm {P}',shell=True)
