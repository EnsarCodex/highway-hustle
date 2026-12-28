# Writes the five map songs. Needs: fluidsynth, ffmpeg, numpy, scipy, mido and FluidR3_GM.sf2 (free MIT licence).
#   python3 make.py /path/FluidR3_GM.sf2 [summer fall snow desert neon]
# Everything is mixed in a circle, so the end flows into the start without a gap.
import numpy as np,mido,subprocess,sys,os,re,json
from scipy.signal import butter,sosfilt,lfilter,fftconvolve
from scipy.io import wavfile
SR=44100; SF=sys.argv[1]; HERE=os.path.dirname(os.path.abspath(__file__)); TMP='/tmp/song'; os.makedirs(TMP,exist_ok=True)
rng=np.random.default_rng(5)
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pc(s): m=re.match(r'([A-G])([#b]?)(-?\d)$',s); return N[m[1]]+(m[2]=='#')-(m[2]=='b')+12*(int(m[3])+1)
def chord(s,o=4):
    m=re.match(r'([A-G])([#b]?)(.*)$',s); r=N[m[1]]+(m[2]=='#')-(m[2]=='b')+12*(o+1); q={'':(0,4,7),'m':(0,3,7),'5':(0,7,12),'maj7':(0,4,7,11),'m7':(0,3,7,10),'add9':(0,4,7,14),'sus4':(0,5,7)}[m[3]]; return [r+i for i in q]
def near(ch,lo):            # put the chord notes just above lo, so chords move softly
    return sorted((n-lo)%12+lo for n in ch)
def mel(text,start=0,vel=96,tr=0,leg=.94):
    t=start; out=[]
    for w in text.replace('|',' ').split():
        n,d=w.split('/'); d=float(d)
        if n!='r': out.append((t,d*leg,pc(n)+tr,vel+(6 if t%1==0 else 0)))
        t+=d
    assert abs((t-start)/4-round((t-start)/4))<1e-9,(t-start,text[:40]); return out
class Song:
    def __init__(s,name,bpm,bars): s.name,s.bpm,s.bars=name,bpm,bars; s.b=60/bpm; s.n=round(bars*4*s.b*SR); s.st=[]
    # real instruments
    def gm(s,prog,notes,db,pan=0,rev=.15,dly=0,duck=0,hp=0,lp=0,drum=False,hum=.008,name=''):
        mid=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm))); ch=9 if drum else 0; ev=[(0,0,mido.Message('program_change',channel=ch,program=prog))]
        fast={40:4200,110:4200,48:2600,49:1400,52:1800,78:2200,73:1500,77:1200,60:1500}.get(prog,0) if not drum else 0; early={40:.035,110:.035,48:.035,49:.05,52:.04,78:.03,73:.025,77:.03,60:.025,68:.02,71:.02,22:.02,21:.02}.get(prog,0) if not drum else 0
        if fast: q=8192-fast//2; ev+=[(0,0,mido.Message('control_change',channel=ch,control=c,value=x)) for c,x in ((99,120),(98,34),(38,q&127),(6,q>>7))]
        for t,d,p,v in notes:
            t=max(0,t-early/s.b+rng.normal(0,hum)/s.b*.6); v=int(np.clip(v+rng.normal(0,3),1,127)); a=round(t*960); e=max(a+30,round((t+d)*960)); ev+=[(a,2,mido.Message('note_on',channel=ch,note=int(p),velocity=v)),(e,1,mido.Message('note_off',channel=ch,note=int(p),velocity=0))]
        ev.sort(key=lambda q:(q[0],q[1])); last=0
        for a,_,m in ev: tr.append(m.copy(time=a-last)); last=a
        tr.append(mido.Message('note_off',channel=ch,note=0,velocity=0,time=960*8)); mid.save(TMP+'/t.mid')
        subprocess.run(['fluidsynth','-ni','-R','0','-C','0','-g','0.6','-r',str(SR),'-F',TMP+'/t.wav',SF,TMP+'/t.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        r,x=wavfile.read(TMP+'/t.wav'); x=x.astype(float)/32768
        if not drum and prog in (40,110,48,78): p=lfilter([1-np.exp(-1/(SR*.03))],[1,-np.exp(-1/(SR*.03))],np.abs(x).max(1)); x=x*((np.maximum(p,2e-4)/p.max())**-.5)[:,None]      # slow bows: lift the quiet start of every note
        s.add(s.fold(x),db,pan,rev,dly,duck,hp,lp,name or 'gm%d'%prog)
    def fold(s,x):
        y=np.zeros((s.n,2))
        for i in range(0,len(x),s.n): c=x[i:i+s.n]; y[:len(c)]+=c
        return y
    # own sounds: f(note,seconds,velocity)->mono or stereo wave
    def syn(s,f,notes,db,pan=0,rev=.15,dly=0,duck=0,hp=0,lp=0,name=''):
        y=np.zeros((s.n,2)); mem={}
        for t,d,p,v in notes:
            k=(p,round(d,3)); 
            if k not in mem: w=f(p,d*s.b); mem[k]=w if w.ndim==2 else np.stack([w,w],1)
            w=mem[k]*(v/100)**1.4; i=round(t*s.b*SR)%s.n; ix=(i+np.arange(len(w)))%s.n; np.add.at(y,ix,w) if len(w)>s.n else y.__setitem__(ix,y[ix]+w)
        s.add(y,db,pan,rev,dly,duck,hp,lp,name or f.__name__)
    def add(s,y,db,pan,rev,dly,duck,hp,lp,name):
        z=np.concatenate([y,y])
        if hp: z=sosfilt(butter(2,hp,'high',fs=SR,output='sos'),z,axis=0)
        if lp: z=sosfilt(butter(2,lp,'low',fs=SR,output='sos'),z,axis=0)
        y=z[s.n:]; y=y*10**((db-loud(y,True))/20)
        if pan: y=y*np.array([min(1,1-pan),min(1,1+pan)])
        s.st.append(dict(y=y,rev=rev,dly=dly,duck=duck,name=name))
    def mix(s,kicks=(),depth=.6,rt=1.6,width=1.):
        t=np.arange(s.n)/SR/s.b; env=np.ones(s.n)
        for k in kicks: u=(t-k)%(s.bars*4); env=np.minimum(env,1-depth*np.exp(-np.maximum(u-.04,0)*5.5)*(u<1.6))
        dry=np.zeros((s.n,2)); R=np.zeros((s.n,2)); D=np.zeros((s.n,2))
        for q in s.st: y=q['y']*(1-q['duck']*(1-env))[:,None]; dry+=y; R+=y*q['rev']; D+=y*q['dly']
        F=lambda a:np.fft.rfft(a,axis=0); I=lambda a:np.fft.irfft(a,s.n,axis=0)
        L=min(s.n,int(SR*rt*1.4)); g=np.random.default_rng(9).normal(0,1,(L,2)); e=np.exp(-6.9*np.arange(L)/SR/rt); ir=np.zeros((s.n,2)); g=sosfilt(butter(1,5200,'low',fs=SR,output='sos'),g,axis=0); g=sosfilt(butter(2,240,'high',fs=SR,output='sos'),g,axis=0); pre=int(.018*SR); ir[pre:L]=(g*e[:,None])[:L-pre]; ir/=np.sqrt((ir**2).sum(0)); wet=I(F(R)*F(ir))
        de=np.zeros((s.n,2)); st=.75*s.b*SR
        for k in range(1,7): de[int(st*k)%s.n,k%2]+=.55**k*1.4
        D=I(F(D.mean(1)[:,None]*np.ones(2))*F(de)); D=sosfilt(butter(1,4200,'low',fs=SR,output='sos'),np.concatenate([D,D]),axis=0)[s.n:]
        return dry+wet*1.0+D
def kw(x): x=lfilter([1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585],x,axis=0); return lfilter([1,-2,1],[1,-1.99004745483398,.99007225036621],x,axis=0)
def loud(x,gate=True):      # how loud it sounds (LUFS), only where something plays
    p=(kw(x)**2).sum(1); h=int(.4*SR); c=np.cumsum(np.r_[0,p]); b=(c[h::h//4]-c[:-h:h//4][:len(c[h::h//4])])/h; b=b[b>1e-9]; m=-.691+10*np.log10(b.mean()); 
    if gate: b=b[-.691+10*np.log10(b)>m-10]
    return -.691+10*np.log10(b.mean())
REF=None; ED=np.array([30,60,120,220,350,600,1000,1700,2800,4500,7000,10500,16000])
def prof(x): X=(np.abs(np.fft.rfft(x,axis=0))**2).sum(1); f=np.fft.rfftfreq(len(x),1/SR); v=np.array([10*np.log10(X[(f>=a)&(f<b)].sum()+1e-9) for a,b in zip(ED[:-1],ED[1:])]); return v-10*np.log10((10**(v/10)).sum())
def match(z,k=.72):      # moves the tone most of the way to the home song
    for _ in range(2):
        g=np.clip((REF-prof(z))*k,-8,9); c=np.sqrt(ED[:-1]*ED[1:]); f=np.fft.rfftfreq(len(z),1/SR); G=np.interp(np.log(np.maximum(f,20)),np.log(c),g); z=np.fft.irfft(np.fft.rfft(z,axis=0)*(10**(G/20))[:,None],len(z),axis=0); k=.35
    return z
def master(x,target):
    n=len(x); z=np.concatenate([x,x]); z=sosfilt(butter(2,32,'high',fs=SR,output='sos'),z,axis=0); z*=10**((-15-loud(z))/20)
    if REF is not None: z=match(z)
    p=np.sqrt(lfilter([1-np.exp(-1/(SR*.05))],[1,-np.exp(-1/(SR*.05))],(z**2).max(1))); g=np.minimum(1,(np.maximum(p,1e-6)/.22)**(-.35)); g=lfilter([1-np.exp(-1/(SR*.02))],[1,-np.exp(-1/(SR*.02))],g); z*=g[:,None]
    for _ in range(4):
        z*=10**((target-loud(z[n:]))/20); a=np.abs(z).max(1); C=.89; from scipy.ndimage import maximum_filter1d,uniform_filter1d; w=int(.004*SR)|1; q=np.minimum(1,C/np.maximum(maximum_filter1d(a,w*2+1),1e-9)); q=uniform_filter1d(q,w); 
        rel=lfilter([1-np.exp(-1/(SR*.03))],[1,-np.exp(-1/(SR*.03))],q); q=np.minimum(q,rel); z*=q[:,None]
    return z[n:]
# ---------- drum and synth sounds
def nz(n): return rng.normal(0,1,n)
def T(d): return np.arange(int(d*SR))/SR
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def hpf(x,a,o=2): return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
def lpf(x,a,o=2): return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def kick(p,d): t=T(.42); f=47+110*np.exp(-t*38)+190*np.exp(-t*190); return np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.5))*np.minimum(1,(.42-t)*40)+hpf(nz(len(t)),2500)*np.exp(-t*420)*.16
def stomp(p,d): t=T(.5); f=58+60*np.exp(-t*30); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*11)+lpf(nz(len(t)),420)*np.exp(-t*26)*1.5
def snare(p,d): t=T(.32); return (np.sin(2*np.pi*(186*t+3*(1-np.exp(-t*40))))*np.exp(-t*24)*.7+bp(nz(len(t)),1100,9500)*np.exp(-t*15)*.55)
def gsnare(p,d): t=T(.46); g=np.where(t<.24,1,np.exp(-(t-.24)*60)); return np.sin(2*np.pi*(170*t+3*(1-np.exp(-t*40))))*np.exp(-t*20)*.8+bp(nz(len(t)),700,8500)*(np.exp(-t*22)*.6+.17*g)
def clap(p,d):
    t=T(.36); e=sum(np.where(t>=o,np.exp(-(t-o)*(190 if o<.03 else 17)),0) for o in (0,.011,.022,.034)); return bp(nz(len(t)),850,5200)*e*.8
def hat(p,d): t=T(.07); return hpf(nz(len(t)),7600,4)*np.exp(-t*70)
def ohat(p,d): t=T(.26); return hpf(nz(len(t)),6800,4)*np.exp(-t*13)*np.minimum(1,(.26-t)*60)
def shk(p,d): t=T(.10); return bp(nz(len(t)),4800,12000)*np.sin(np.pi*np.minimum(1,t/.10))**1.5
def crash(p,d): t=T(2.2); return hpf(nz(len(t)),4200,2)*np.exp(-t*2.6)*(1-np.exp(-t*300))
def tom(p,d): t=T(.42); f0=440*2**((p-69)/12); return np.sin(2*np.pi*np.cumsum(f0*(1+.7*np.exp(-t*28)))/SR)*np.exp(-t*8.5)+bp(nz(len(t)),300,3000)*np.exp(-t*50)*.25
def dum(p,d): t=T(.55); f=88+46*np.exp(-t*42); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.8)+.35*np.sin(2*np.pi*176*t)*np.exp(-t*20)+bp(nz(len(t)),300,1800)*np.exp(-t*90)*.5
def tek(p,d): t=T(.16); return (np.sin(2*np.pi*410*t)*.35+np.sin(2*np.pi*905*t)*.45+np.sin(2*np.pi*1480*t)*.22)*np.exp(-t*42)+hpf(nz(len(t)),2600)*np.exp(-t*110)*.55
def ka(p,d): t=T(.10); return (np.sin(2*np.pi*620*t)*.35+np.sin(2*np.pi*1250*t)*.35)*np.exp(-t*62)+hpf(nz(len(t)),3200)*np.exp(-t*140)*.35
def riser(p,d): t=T(d); u=t/d; x=nz(len(t)); return (hpf(x,900)*u+lpf(x,900)*u*.4)*u**1.6*np.minimum(1,(d-t)*80)
def saw(f,t,bright,dec,ph=0,kmax=60):       # clean saw wave whose bright notes fade first, like a real filter
    K=min(kmax,int(15500/f)); y=np.zeros(len(t))
    for k in range(1,K+1): y+=np.sin(2*np.pi*k*f*t+ph*k*1.7)/k*np.exp(-t*dec*k)/(1+(k*f/bright)**2)
    return y
def env(t,d,a,r): return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(d+r-t)/r))
def hz(p): return 440*2**((p-69)/12)
def sbass(p,d): t=T(d+.05); f=hz(p); return np.tanh(1.4*(saw(f,t,900,1.3)*.8+saw(f*1.004,t,900,1.3,1)*.6+np.sin(2*np.pi*f*t)*.7))*env(t,d,.004,.045)
def subb(p,d): t=T(d+.06); f=hz(p); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t)))*env(t,d,.006,.05)
def pluck(p,d): t=T(.5); f=hz(p); return np.stack([saw(f*.997,t,2600,.55)+saw(f*1.004,t,2600,.55,1),saw(f*1.003,t,2600,.55,2)+saw(f*.996,t,2600,.55,3)],1)*(np.exp(-t*6)*np.minimum(1,t/.002)*np.minimum(1,(.5-t)*20))[:,None]
def spad(p,d):
    t=T(d+.5); f=hz(p); L=sum(saw(f*2**(c/1200),t,1500,0,i*1.3,24) for i,c in enumerate((-13,-4,6))); R=sum(saw(f*2**(c/1200),t,1500,0,i*2.1+.5,24) for i,c in enumerate((-7,3,12))); return np.stack([L,R],1)*env(t,d,.05,.45)[:,None]
def lead(p,d):
    t=T(d+.14); f=hz(p); v=1+.0045*np.sin(2*np.pi*5.4*t)*np.clip((t-.22)*5,0,1); th=np.cumsum(f*v)/SR; y=0
    for i,c in enumerate((0,7,-8)): y=y+sum(np.sin(2*np.pi*k*th*2**(c/1200)+i*k)/k/(1+(k*f/3400)**2) for k in range(1,min(34,int(15000/f))+1))*(1 if i==0 else .6)
    return y*env(t,d,.012,.13)
def B(bars,steps,v=100,p=60,d=.25): return [(b*4+x[0] if isinstance(x,tuple) else b*4+x,d,p,x[1] if isinstance(x,tuple) else v) for b in bars for x in steps]
def fill_toms(bar): return [(bar*4+2+i*.25,.25,p,88+i*3) for i,p in enumerate((55,55,52,52,48,48,43,43))]
R8=lambda a,b:range(a,b)
# ================= SUMMER: sunny tropical pop, D major
def summer():
    s=Song('summer',120,32); C=['D','A','Bm','G']*8
    M='F#5/.5 A5/.5 A5/1 F#5/.5 E5/.5 D5/1 | E5/.5 E5/.5 C#5/1 E5/1.5 r/.5 | D5/.5 F#5/.5 F#5/1 D5/.5 C#5/.5 B4/1 | D5/.5 D5/.5 B4/.5 D5/1 E5/1 r/.5 | F#5/.5 A5/.5 A5/1 B5/.5 A5/.5 F#5/1 | E5/.5 F#5/.5 E5/1 C#5/.5 E5/1 r/.5 | D5/.5 E5/.5 F#5/1 A5/.5 F#5/.5 E5/.5 D5/.5 | E5/1 D5/.5 B4/.5 D5/2'
    V='A4/.5 D5/.5 r/.5 F#5/.5 r/.5 E5/.5 D5/1 | C#5/.5 E5/.5 r/.5 A4/.5 r/2 | B4/.5 D5/.5 r/.5 F#5/.5 r/.5 E5/.5 D5/1 | B4/.5 D5/.5 r/.5 G4/.5 r/.5 A4/.5 B4/1 | A4/.5 D5/.5 r/.5 F#5/.5 r/.5 A5/.5 F#5/1 | E5/.5 C#5/.5 r/.5 A4/.5 r/2 | B4/.5 D5/.5 r/.5 F#5/.5 r/.5 A5/.5 F#5/1 | G5/.5 F#5/.5 E5/.5 D5/.5 r/2'
    full=[*R8(8,16),*R8(16,24),*R8(28,32)]
    K=B([*R8(4,24),*R8(28,32)],(0,1,2,3)); s.syn(kick,K,-15,rev=.02); s.syn(clap,B([*R8(4,24),*R8(28,32)],(1,3),92),-20,rev=.25); s.syn(ohat,B(full,(.5,1.5,2.5,3.5),80),-27,pan=.15); s.syn(shk,B(range(32),[(i*.25,98 if i%4==2 else 62) for i in range(16)]),-30,pan=-.3); s.syn(crash,[(32,1,60,80),(64,1,60,90),(0,1,60,60)],-27,rev=.3); s.syn(riser,[(28,4,60,90),(60,4,60,90),(124,4,60,80)],-27)
    gt=[]
    for b,c in enumerate(C):
        if 24<=b<26: continue
        ch=near(chord(c),54)+[near(chord(c),54)[0]+12]
        for t,v,up in ((0,100,0),(1,86,0),(1.5,78,1),(2.5,82,1),(3,92,0),(3.5,76,1)):
            for i,n in enumerate(reversed(ch) if up else ch): gt.append((b*4+t+i*.018,.42,n,v-i*2))
    s.gm(25,gt,-22,pan=-.35,rev=.12,hp=170,duck=.3)
    s.gm(0,[(b*4+t,.7,n,v) for b in [*R8(8,24),*R8(24,32)] for t,v in (((0,92),(1.5,80),(3,86)) if b<24 or b>27 else ((0,70),)) for n in near(chord(C[b]),62)],-23,pan=.3,rev=.2,duck=.5)
    bs=[]
    for b,c in enumerate(C):
        r=chord(c,2)[0]; r=r-12 if r>45 else r
        if 24<=b<28: bs.append((b*4,3.6,r,86)); continue
        for t,d,o in ((0,.7,0),(1.5,.45,0),(2.5,.45,12),(3,.4,0),(3.5,.4,7)) if b>=4 else ((0,1.4,0),(2.5,1,0)): bs.append((b*4+t,d,r+o,96))
    s.gm(33,bs,-19,rev=.03,duck=.45); s.syn(subb,bs,-23,rev=0,duck=.6)
    s.gm(12,mel(V,0,96)+mel(V,32,98)+mel(V,96,92),-20,pan=.2,rev=.25,dly=.18)
    s.gm(114,mel(M,64,104),-17.5,rev=.22,dly=.12); s.gm(78,mel(M,64,88),-24,rev=.3); s.gm(73,mel(M,96,84)[:14],-24,rev=.35,dly=.2)
    s.gm(48,[(b*4,3.9,n,72) for b in R8(16,32) for n in near(chord(C[b]),66)],-27,rev=.4,duck=.5)
    s.gm(61,[(b*4+t,.3,n,96) for b in (19,23) for t in (2.5,3,3.5) for n in near(chord('G'),67)],-24,rev=.2)
    return s,s.mix([k[0] for k in K],.5,1.4)
# ================= FALL: warm country-folk with violin and banjo, G major
def fall():
    s=Song('fall',112,32); C=(['G','D','Em','C','G','D','C','D']*4)
    M='B4/.5 D5/.5 G5/1 F#5/.5 G5/.5 D5/1 | A4/.5 D5/.5 F#5/1 E5/.5 F#5/.5 D5/1 | B4/.5 E5/.5 G5/1 F#5/.5 E5/.5 B4/1 | C5/.5 E5/.5 G5/.5 E5/.5 D5/1 C5/1 | B4/.5 D5/.5 G5/1 A5/.5 G5/.5 D5/1 | F#5/.5 E5/.5 D5/1 A4/.5 B4/.5 D5/1 | E5/.5 D5/.5 C5/.5 E5/.5 G5/1 E5/1 | D5/1 E5/.5 F#5/.5 D5/2'
    H='G4/.5 B4/.5 D5/1 D5/.5 D5/.5 B4/1 | F#4/.5 A4/.5 D5/1 C#5/.5 D5/.5 A4/1 | G4/.5 B4/.5 E5/1 D5/.5 B4/.5 G4/1 | G4/.5 C5/.5 E5/.5 C5/.5 B4/1 G4/1 | G4/.5 B4/.5 D5/1 D5/.5 D5/.5 B4/1 | D5/.5 C5/.5 A4/1 F#4/.5 G4/.5 A4/1 | C5/.5 B4/.5 G4/.5 C5/.5 E5/1 C5/1 | A4/1 C5/.5 D5/.5 A4/2'
    V='D5/1.5 B4/.5 A4/.5 G4/.5 B4/1 | A4/1.5 F#4/.5 D4/1 r/1 | G4/1.5 B4/.5 E5/.5 D5/.5 B4/1 | C5/1 B4/.5 A4/.5 G4/1 r/1 | D5/1.5 B4/.5 A4/.5 G4/.5 B4/1 | A4/1 D5/1 F#5/.5 E5/.5 D5/1 | E5/1 D5/.5 C5/.5 B4/.5 C5/.5 E5/1 | D5/2 A4/1 r/1'
    K=B([*R8(0,24),*R8(26,32)],((0,104),(2,96)))+B([*R8(8,24),*R8(28,32)],((1.5,76),(3.5,70))); s.syn(stomp,K,-16,rev=.08); s.syn(clap,B([*R8(4,24),*R8(26,32)],(1,3),90),-20.5,rev=.22); s.syn(snare,B([*R8(16,24),*R8(28,32)],((1,80),(3,84),(3.75,50))),-24,rev=.15)
    s.gm(0,[(t,.2,54,v) for t,_,_,v in B([*R8(8,24),*R8(26,32)],[(i*.5,96 if i%2 else 62) for i in range(8)])],-28,pan=.35,drum=True); s.syn(shk,B(range(32),[(i*.25,92 if i%4==2 else 55) for i in range(16)]),-32,pan=-.35)
    gt=[]; bj=[]; bs=[]; ac=[]
    for b,c in enumerate(C):
        ch=near(chord(c),50); ch=ch+[ch[0]+12]; r=chord(c,2)[0]; r=r-12 if r>45 else r
        for t,v,up in ((0,96,0),(1,92,0),(1.5,72,1),(2,86,0),(2.5,70,1),(3,94,0),(3.5,74,1)):
            for i,n in enumerate(reversed(ch) if up else ch): gt.append((b*4+t+i*.014,.45,n,v-i*2))
        hi=near(chord(c),62); hi=hi+[hi[0]+12]; 
        for i,k in enumerate((0,2,3,1,2,3,0,2,3,1,2,3,0,2,3,1)): bj.append((b*4+i*.25,.24,hi[k],94 if i%3==0 else 74))
        for t,o,d in ((0,0,.9),(2,-5 if r>43 else 7,.9)) if b%2==0 else ((0,0,.9),(2,-5 if r>43 else 7,.7),(3,0,.45),(3.5,2,.4)): bs.append((b*4+t,d,r+o,98))
        if b>=8 : ac+=[(b*4+t,d,n,76) for t,d in ((0,1.8),(2,1.8)) for n in near(chord(c),60)]
    s.gm(25,gt,-20.5,pan=-.3,rev=.12,hp=130); s.gm(105,[q for q in bj if not 96<=q[0]<104],-24,pan=.4,rev=.14); s.gm(32,bs,-18,rev=.05); s.gm(21,ac,-27,pan=.15,rev=.25,lp=5000)
    s.gm(40,mel(V,32,92)+mel(V,96,86),-20.5,pan=-.08,rev=.3); s.gm(110,mel(M,64,104),-18,rev=.28,dly=.06); s.gm(25,mel(M,64,104),-24,pan=-.1,rev=.2); s.gm(25,mel(V,32,96),-26,rev=.2); s.gm(40,mel(H,64,86),-24,pan=.25,rev=.3); s.gm(73,mel(M,64,84,12),-29,pan=-.2,rev=.35)
    s.gm(22,mel('r/4 | r/3 D5/.5 E5/.5 | G5/1.5 E5/.5 D5/1 B4/1 | C5/1 D5/.5 E5/.5 D5/2 | r/4 | r/3 A4/.5 B4/.5 | C5/1 E5/1 G5/1 E5/1 | D5/3 r/1',0,88),-22,rev=.28)
    s.gm(48,[(b*4,3.9,n,70) for b in R8(16,32) for n in near(chord(C[b]),62)],-28,rev=.4)
    return s,s.mix(rt=1.5)
# ================= SNOW: sparkling winter ride, C major
def snow():
    s=Song('snow',126,32); C=['F','G','Am','C','F','G','C','C']*4
    M='A5/.5 C6/.5 E6/1 D6/.5 C6/.5 A5/1 | B5/.5 D6/.5 G6/1 D6/1 B5/1 | C6/.5 E6/.5 A6/.5 E6/.5 D6/.5 C6/.5 B5/1 | G5/.5 C6/.5 E6/1.5 D6/.5 C6/1 | A5/.5 C6/.5 F6/1 E6/.5 D6/.5 C6/1 | D6/.5 E6/.5 D6/.5 B5/.5 G5/1 B5/1 | C6/1 G5/.5 C6/.5 E6/1 G6/1 | F6/.5 E6/.5 D6/.5 E6/.5 C6/2'
    V='C5/1 A4/.5 C5/.5 F5/1 E5/1 | D5/1.5 B4/.5 G4/2 | C5/1 E5/.5 D5/.5 C5/1 A4/1 | G4/2 C5/1 E5/1 | F5/1 E5/.5 D5/.5 C5/1 A4/1 | B4/1.5 D5/.5 G5/2 | E5/1 D5/.5 C5/.5 G4/1 C5/1 | C5/3 r/1'
    on=[*R8(8,24),*R8(28,32)]; K=B(on,(0,1,2,3)); s.syn(kick,K,-16,rev=.02); s.syn(snare,B(on,(1,3),92),-21,rev=.3); s.syn(clap,B([*R8(16,24)],(1,3),88),-24,rev=.3); s.syn(hat,B(on,[(i*.5+.25*(i%2)*0,90 if i%2 else 55) for i in range(8)]),-31,pan=.2); s.syn(crash,[(32,1,60,80),(64,1,60,92),(112,1,60,70)],-28,rev=.35); s.syn(riser,[(28,4,60,90),(60,4,60,90),(108,4,60,95)],-28); s.syn(tom,fill_toms(27),-22,rev=.2)
    s.gm(0,[(t,.2,83,v) for t,_,_,v in B(range(32),[(i*.5,104 if i%2==0 else 78) for i in range(8)])],-25,pan=-.25,drum=True,rev=.15)
    ar=[]; pz=[]; bs=[]
    for b,c in enumerate(C):
        a=near(chord(c),72); a=a+[a[0]+12]; r=chord(c,2)[0]; r=r-12 if r>45 else r
        for i,k in enumerate((0,1,2,3,2,1,2,1)): ar.append((b*4+i*.5,.45,a[k],84 if i%2==0 else 70))
        p=near(chord(c),55)
        for t in (0,.75,1.5,2,2.75,3.5): pz+=[(b*4+t,.3,n,88) for n in p[:2]]
        if b>=8 and not 24<=b<28: bs+=[(b*4+t,.42,r+o,98) for t,o in ((0,0),(.5,0),(1,12),(1.5,0),(2,0),(2.5,12),(3,0),(3.5,7))]
        else: bs.append((b*4,3.7,r,82))
    s.gm(8,ar,-23.5,pan=.3,rev=.35,dly=.2); s.gm(45,pz,-22,pan=-.3,rev=.25,duck=.3); s.gm(38,bs,-20,rev=.02,duck=.5,lp=2600); s.syn(subb,bs,-23,rev=0,duck=.6)
    s.gm(9,mel(M,64,100),-20,rev=.3,dly=.12); s.gm(10,mel(M,64,96),-22,rev=.3); s.gm(48,mel(M,64,96,-12),-20,rev=.35); s.gm(11,mel(M,0,80,-12),-22,rev=.35,dly=.15)
    s.gm(48,mel(V,32,96),-19.5,rev=.35); s.gm(71,mel(V,32,84),-25,rev=.3); s.gm(9,mel(V,96,84,12),-22,rev=.4,dly=.2)
    s.gm(49,[(b*4,3.95,n,72) for b in range(32) for n in near(chord(C[b]),60)],-25,rev=.4,duck=.4); s.gm(52,[(b*4,3.95,n,74) for b in [*R8(16,32)] for n in near(chord(C[b]),64)],-26,rev=.5,duck=.4)
    s.gm(60,[(b*4+t,d,n,88) for b in R8(16,24) for t,d in ((0,1.4),(1.5,.4),(2,1.8)) for n in near(chord(C[b]),53)],-26,pan=.2,rev=.3)
    return s,s.mix([k[0] for k in K],.45,2.0)
# ================= DESERT: Arabian caravan at full speed, E phrygian dominant
def desert():
    s=Song('desert',124,32); C=['E','E','F','E']*4+['E','F','Dm','E']*2+['E','E','F','E']*2
    RF='E4/.5 F4/.25 E4/.25 G#4/.5 A4/.5 B4/.5 A4/.25 G#4/.25 F4/.5 E4/.5 | B4/.5 C5/.25 B4/.25 A4/.5 G#4/.5 A4/.25 G#4/.25 F4/.5 E4/1 | F4/.5 A4/.5 C5/.5 B4/.25 A4/.25 C5/.5 B4/.5 A4/.5 F4/.5 | G#4/.5 A4/.25 G#4/.25 F4/.5 G#4/.5 E4/2'
    M='B5/1.5 C6/.25 B5/.25 A5/.5 G#5/.5 A5/1 | A5/1 C6/1 B5/.5 A5/.5 F5/1 | A5/.5 F5/.5 D5/1 E5/.5 F5/.5 A5/1 | G#5/.5 F5/.5 E5/1 B5/1 r/1 | E6/1.5 D6/.25 C6/.25 B5/1 G#5/1 | A5/.5 B5/.5 C6/1 A5/.5 C6/.5 F5/1 | D6/1 C6/.5 B5/.5 A5/.5 F5/.5 D5/1 | E5/.5 F5/.5 G#5/.5 B5/.5 E6/2'
    F='E5/2 F5/.25 E5/.25 D5/.5 E5/1 | r/1 G#5/1 A5/.5 G#5/.5 F5/1 | A5/1.5 G#5/.25 F5/.25 A5/1 C6/1 | B5/.5 A5/.5 G#5/.5 F5/.5 E5/2'
    allb=[*R8(0,24),*R8(26,32)]
    s.syn(dum,B(allb,((0,104),(2,100)))+B([*R8(8,24),*R8(28,32)],((2.75,64),)),-16.5,rev=.10); s.syn(tek,B(allb,((.5,92),(1.5,96),(3,98)))+B([*R8(4,24),*R8(28,32)],((3.5,70),(3.75,82))),-20.5,pan=.15,rev=.18); s.syn(ka,B(allb,[(x,v) for x,v in ((.25,56),(.75,62),(1,58),(1.25,64),(1.75,58),(2.25,60),(2.5,66),(3.25,60))]),-26,pan=-.3,rev=.15)
    K=B([*R8(8,24),*R8(28,32)],(0,1,2,3)); s.syn(kick,K,-17.5,rev=.02); s.syn(clap,B([*R8(16,24)],(1,3),90),-22,rev=.3); s.gm(0,[(t,.2,54,v) for t,_,_,v in B(allb,[(i*.25,98 if i%4==2 else 58) for i in range(16)])],-29,pan=.35,drum=True); s.syn(crash,[(32,1,60,80),(64,1,60,92)],-28,rev=.35); s.syn(riser,[(28,4,60,80),(60,4,60,90),(108,4,60,90)],-28)
    bs=[]
    for b,c in enumerate(C):
        r=chord(c,2)[0]; r=r-12 if r>44 else r
        bs+=[(b*4,3.7,r,84)] if b<8 or 24<=b<28 else [(b*4+t,d,r+o,98) for t,d,o in ((0,.45,0),(.75,.22,0),(1,.45,0),(1.5,.45,12),(2,.45,0),(2.75,.22,0),(3,.45,0),(3.5,.45,1 if c=='E' else 0))]
    s.syn(sbass,bs,-20.5,rev=.02,duck=.45,lp=1500); s.syn(subb,bs,-23,rev=0,duck=.5)
    r1=mel(RF,0,100)+mel(RF,16,100)+mel(RF,32,104)+mel(RF,48,104)+mel(RF,112,100); s.gm(104,r1,-22,pan=-.3,rev=.2); s.gm(24,r1,-20,pan=.1,rev=.2); s.gm(24,[(t+.02,d,p-12,v) for t,d,p,v in r1],-24,pan=.35,rev=.2)
    s.gm(48,mel(RF,32,104)+mel(RF,48,104)+mel(RF,112,96),-21,rev=.3); s.gm(48,mel(RF,32,100,-12)+mel(RF,48,100,-12),-23,rev=.3)
    s.gm(73,mel(M,64,100),-18.5,rev=.35,dly=.12); s.gm(68,mel(M,64,96),-22,pan=-.1,rev=.3); s.gm(48,mel(M,64,96),-22,rev=.35); s.gm(77,mel(F,96,96),-19.5,rev=.45,dly=.25)
    s.gm(49,[(b*4,3.95,n,74) for b in R8(16,32) for n in near(chord(C[b]+('5' if C[b]=='E' and b>=24 else '')),52)],-25,rev=.4,duck=.3)
    st=[(b*4+x,.2,n,96) for b in R8(16,24) for x in (0,.5,.75,1.5,2,2.5,2.75,3.5) for n in near(chord(C[b]),64)[:2]]; s.gm(45,st,-25,pan=.3,rev=.25)
    return s,s.mix([k[0] for k in K],.4,1.8)
# ================= NEON CITY: synthwave at night, F minor
def neon():
    s=Song('neon',122,32); C=['Fm','Db','Ab','Eb']*8
    M='C5/1 F5/.5 G5/.5 Ab5/1.5 G5/.5 | F5/1 Db5/.5 F5/.5 Ab5/1 C6/1 | Bb5/1.5 Ab5/.5 Eb5/1 C5/1 | Bb4/.5 Eb5/.5 G5/1 F5/.5 Eb5/.5 G5/1 | C5/.5 F5/.5 Ab5/1 C6/1.5 Bb5/.5 | Ab5/1 F5/.5 Ab5/.5 Db6/1 C6/1 | Bb5/.5 C6/.5 Ab5/1 Eb5/1 Ab5/1 | G5/1 Bb5/1 G5/1 Eb5/1'
    V='r/1 Ab5/.5 G5/.5 F5/1 C5/1 | r/1 F5/.5 Eb5/.5 Db5/2 | r/1 Eb5/.5 F5/.5 Ab5/1 Eb5/1 | G5/1.5 F5/.5 Eb5/2'
    on=[*R8(4,24),*R8(28,32)]; K=B(on,(0,1,2,3)); s.syn(kick,K,-15,rev=.02); s.syn(gsnare,B([*R8(4,24),*R8(28,32)],(1,3),100),-18.5,rev=.28); s.syn(hat,B([*R8(4,24),*R8(26,32)],[(i*.25,92 if i%4==2 else 60) for i in range(16)]),-30,pan=.2); s.syn(ohat,B([*R8(8,24),*R8(28,32)],(.5,1.5,2.5,3.5),84),-28,pan=-.1); s.syn(crash,[(16,1,60,70),(32,1,60,80),(64,1,60,96),(112,1,60,80)],-27,rev=.35); s.syn(riser,[(12,4,60,80),(60,4,60,90),(104,8,60,95)],-26); s.syn(tom,fill_toms(15)+fill_toms(27)+fill_toms(23),-19,rev=.3)
    bs=[]; ar=[]; st=[]
    for b,c in enumerate(C):
        r=chord(c,1)[0]; r=r+12 if r<29 else r
        if 24<=b<27: bs.append((b*4,3.8,r,84))
        else: bs+=[(b*4+i*.25,.21,r+(12 if i%4 in (2,) else 0),104 if i%4==0 else 82) for i in range(16)]
        a=near(chord(c),65); a=a+[a[0]+12,a[1]+12]
        for i,k in enumerate((0,2,1,3,2,4,3,1,0,2,1,3,4,3,2,1)): ar.append((b*4+i*.25,.24,a[k],92 if i%4==0 else 72))
        if 8<=b<24 or b>=28: st+=[(b*4+t,d,n,96) for t,d in ((0,.4),(.75,.4),(1.5,.4),(2.5,.8)) for n in near(chord(c),60)]
    s.syn(sbass,bs,-17.5,rev=.02,duck=.7,lp=2600); s.syn(subb,bs,-22,rev=0,duck=.7); s.syn(pluck,ar,-23,rev=.2,dly=.3,duck=.4,hp=300)
    s.syn(spad,[(b*4,3.9,n,90) for b in range(32) for n in near(chord(C[b]),55)],-23.5,rev=.4,duck=.65,hp=180); s.syn(pluck,st,-23,pan=0,rev=.25,duck=.4,hp=200)
    s.syn(lead,mel(M,64,100),-18,rev=.28,dly=.24); s.syn(lead,mel(M,64,80,-12),-25,rev=.2); s.syn(pluck,mel(V,32,100)+mel(V,48,100),-20,rev=.3,dly=.35); s.gm(4,mel(V,96,90)+mel(V,112,94),-20,rev=.35,dly=.3)
    s.gm(52,[(b*4,3.95,n,78) for b in R8(16,28) for n in near(chord(C[b]),67)],-27,rev=.5,duck=.5)
    return s,s.mix([k[0] for k in K],.62,1.9)
if __name__=='__main__':
    p=TMP+'/home.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',HERE+'/song.mp3','-ar',str(SR),p],check=True); _,h=wavfile.read(p); h=h.astype(float)/32768; tgt=loud(h); REF=prof(h); print('home song loudness %.1f'%tgt)
    info=json.load(open(HERE+'/loops.json')) if os.path.exists(HERE+'/loops.json') else {}
    for n in sys.argv[2:] or ['summer','fall','snow','desert','neon']:
        s,x=globals()[n](); y=master(x,tgt); out=np.concatenate([y[-SR:],y,y[:SR]]); wavfile.write(TMP+'/'+n+'.wav',SR,(np.clip(out,-1,1)*32767).astype('<i2')); info[n]=len(y)/SR
        subprocess.run(['ffmpeg','-v','error','-y','-i',TMP+'/'+n+'.wav','-c:a','libmp3lame','-b:a','96k','-joint_stereo','1',HERE+'/'+n+'.mp3'],check=True); print(n,'%.2f s'%info[n],'loudness %.1f peak %.2f'%(loud(y),abs(y).max()),os.path.getsize(HERE+'/'+n+'.mp3')//1024,'KB',flush=True)
    json.dump(info,open(HERE+'/loops.json','w'))
