import lzma,struct,sys
for a in sys.argv[1:]:
    d=open(a,'rb').read();p=lzma.compress(d,format=lzma.FORMAT_RAW,filters=[{'id':lzma.FILTER_LZMA1,'preset':9|lzma.PRESET_EXTREME,'dict_size':1<<24,'lc':3,'lp':0,'pb':0}])
    open(a[:-4]+'.bin','wb').write(struct.pack('<I',len(d))+p);print(a,len(d),'->',len(p)+4)
