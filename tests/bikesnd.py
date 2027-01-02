# measures the recordings: how loud, how bright, how low, the beat at idle, and how different the bikes are from each other and from the cars
import numpy as np,scipy.io.wavfile as w,scipy.signal as sg,os
ids=['b0','b1','b2','b3','b4','b5','b6','pickup','coupe','rally','muscle','hyper','hauler'];F={}
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig,ax=plt.subplots(7,1,figsize=(12,16))
for k,i in enumerate(ids):
    sr,x=w.read(f'/tmp/wav/{i}.wav'); x=x/32768.
    def seg(a,b): return x[int(a*sr):int(b*sr)]
    def spec(s):
        f,P=sg.welch(s,sr,nperseg=4096); return f,P
    r=[]; prof=[]
    for a,b in [(.6,1.9),(3,6),(8.5,10.8)]:
        s=seg(a,b); f,P=spec(s); c=(f*P).sum()/P.sum(); r.append((20*np.log10(np.sqrt((s**2).mean())+1e-9),c))
        bands=[P[(f>=lo)&(f<hi)].sum() for lo,hi in zip([40,80,160,320,640,1280,2560,5120],[80,160,320,640,1280,2560,5120,12000])]; bands=10*np.log10(np.array(bands)/sum(bands)+1e-6); prof.append(bands)
    s=seg(.6,1.9); e=np.abs(sg.hilbert(s)); e=sg.sosfiltfilt(sg.butter(3,60,fs=sr,output='sos'),e); beat=e.std()/e.mean(); F[i]=np.clip(np.concatenate(prof),-40,0)
    print(f'{i:7s} idle {r[0][0]:6.1f} dB {r[0][1]:5.0f} Hz | gas {r[1][0]:6.1f} dB {r[1][1]:5.0f} Hz | fast {r[2][0]:6.1f} dB {r[2][1]:5.0f} Hz | beat at idle {beat:.2f} | peak {abs(x).max():.2f}')
    if k<7: ax[k].specgram(x,NFFT=2048,Fs=sr,noverlap=1024,vmin=-120,vmax=-35); ax[k].set_ylim(0,5000); ax[k].set_ylabel(i)
plt.tight_layout(); plt.savefig('/tmp/tr/snd.png',dpi=60)
print('difference (dB, average over bands):'); print('       '+' '.join(f'{j:>6s}' for j in ids))
for i in ids[:7]: print(f'{i:7s}'+' '.join(f'{np.abs(F[i]-F[j]).mean():6.1f}' for j in ids))
