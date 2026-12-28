import numpy as np,sys,subprocess
from scipy.signal import butter,sosfilt
def ld(n): return np.fromfile('/home/claude/shots/'+n+'.raw',dtype='<i2')/32768.
def lufs(x):   # K-weighting (48k)
    from scipy.signal import lfilter
    x=lfilter([1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585],x); x=lfilter([1,-2,1],[1,-1.99004745483398,.99007225036621],x); return -0.691+10*np.log10(np.mean(x*x)+1e-12)
def cen(x):
    S=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2; f=np.fft.rfftfreq(len(x),1/48000); return (S*f).sum()/S.sum(), 10*np.log10(S[(f>2500)&(f<6000)].sum()/S.sum()+1e-9),10*np.log10(S[f<120].sum()/S.sum()+1e-9)
s=ld('song'); base=lufs(s[48000*10:48000*50]); g=20*np.log10(.9*.70*.85 if len(sys.argv)<3 else float(sys.argv[2]))
print('music now  %.1f  | before %.1f'%(base+20*np.log10(.50)+g,base+20*np.log10(.75)+g))
for n in sys.argv[1].split(','):
    x=ld(n); seg=lambda a,b:x[int(a*48000):int(b*48000)]
    print('%-12s'%n,' '.join('%s %5.1f'%(k,lufs(seg(a,b))) for k,a,b in [('idle',.3,1),('gear2',2.3,3.2),('gear5',6.6,8),('gear6',9.5,11.5),('TOP',14,16),('NOS',17,18.4),('brake',19.6,20.5)]),'| top bright %d Hz, 2.5-6k %.1f dB, low %.1f dB'%cen(seg(14,16)))
