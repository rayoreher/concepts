from PIL import Image, ImageChops, ImageStat
import glob,os,sys
S=sys.argv[1].rstrip('/')+'/same/'
for f in sorted(glob.glob(S+'*-old-*.png')):
    o=Image.open(f).convert('RGB'); r=[]
    for t in('new','old2'):
        g=f.replace('-old-',f'-{t}-'); r.append(round(sum(ImageStat.Stat(ImageChops.difference(o,Image.open(g).convert('RGB'))).mean)/3,3) if os.path.exists(g) else None)
    print(os.path.basename(f).ljust(34),'new',r[0],' old again',r[1],' brightness',round(ImageStat.Stat(o.convert('L')).mean[0]))
