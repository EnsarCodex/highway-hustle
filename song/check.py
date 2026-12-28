# checks the songs with numbers: tone balance next to the home song, notes that fit, loudness of every part, loop seam
import sys; sys.argv=['x','/home/claude/sf/x/usr/share/sounds/sf2/FluidR3_GM.sf2']
from make import *
def bands(x):
    X=np.abs(np.fft.rfft(x.mean(1)))**2; f=np.fft.rfftfreq(len(x),1/SR); return [10*np.log10(X[(f>=a)&(f<b)].sum()/X.sum()) for a,b in ((30,120),(120,350),(350,1200),(1200,3500),(3500,8000),(8000,16000))]
_,h=wavfile.read(TMP+'/home.wav'); h=h/32768.; crest=lambda x:20*np.log10(abs(x).max()/np.sqrt((x**2).mean())); side=lambda x:10*np.log10(((x[:,0]-x[:,1])**2).sum()/((x[:,0]+x[:,1])**2).sum())
print('home   ',' '.join('%6.1f'%v for v in bands(h)),'crest %.1f side %.1f'%(crest(h),side(h)))
for n,bars in (('summer',32),('fall',32),('snow',32),('desert',32),('neon',32)):
    subprocess.run(['ffmpeg','-v','error','-y','-i',HERE+'/'+n+'.mp3',TMP+'/d.wav'],check=True); r,x=wavfile.read(TMP+'/d.wav'); x=x/32768.; L=json.load(open(HERE+'/loops.json'))[n]; N=int(L*SR); y=x[SR:SR+N]
    a,b=y[-200:],x[SR:SR+200]; jump=abs(y[0]-y[-1]).max(); typ=np.abs(np.diff(y,axis=0)).max(1); sect=[loud(y[int(i*N/8):int((i+1)*N/8)]) for i in range(8)]
    print('%-7s'%n,' '.join('%6.1f'%v for v in bands(y)),'crest %.1f side %.1f'%(crest(y),side(y)),'| seam step %.3f (normal up to %.3f)'%(jump,np.percentile(typ,99)),'| every 4 bars',' '.join('%.0f'%v for v in sect))
