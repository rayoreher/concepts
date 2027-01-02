import glob,os,sys
from PIL import Image,ImageChops,ImageStat
S=sys.argv.pop(1).rstrip('/')+'/'
rows=[]
for m in sys.argv[2:]:
    fs=sorted(glob.glob(S+f'cut/{m}/*.png')); P=[(int(f[:-4].split('-')[-1]),Image.open(f).convert('RGB')) for f in fs]
    gaps=[];last=0;stand=0;prev=None;t_change=P[0][0]
    for t,i in P:
        if prev is not None:
            d=sum(ImageStat.Stat(ImageChops.difference(i,prev)).mean)/3
            if d>.05:
                if t-t_change>90: gaps.append((t_change,t))
                t_change=t
        prev=i
    print(m,'stands still (from,to ms):',gaps[:12]); print('  brightness',[(t,round(ImageStat.Stat(i.convert('L')).mean[0],1)) for t,i in P[::12]])
    rows.append(P)
ts=[50,350,420,1000,1260,1420,1600,2000,2600,3200,3700,4300]
W,H=240,173; I=Image.new('RGB',(W*6,H*2*len(rows)))
for r,P in enumerate(rows):
    for k,t in enumerate(ts):
        i=[q for q in P if q[0]<=t] or [P[0]]; I.paste(i[-1][1].resize((W,H)),(W*(k%6),H*(2*r+k//6)))
I.save(S+sys.argv[1])
