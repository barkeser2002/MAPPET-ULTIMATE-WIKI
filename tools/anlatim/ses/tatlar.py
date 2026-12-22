"""Aynı kayıttan dört farklı efekt tadı (LSP, Zam ve Dragonfly VST3).
tatlar.py girdi.wav çıktı_öneki [a b c d]"""
import sys,numpy as np,soundfile as sf
from pedalboard import load_plugin
from cila import ayar,eq,islet,lufs
V='/usr/lib/vst3/'
def ek(dosya,**k):
    p=load_plugin(V+dosya)
    for a,v in k.items():
        if a not in p.parameters: raise KeyError(a+' '+str(list(p.parameters)))
        setattr(p,a,v)
    return p
deess=lambda thr=-23.,r=2.6: ayar('Compressor Mono',high_pass_filter_mode='24 dB/oct',high_pass_filter_frequency_hz=5200.,sidechain_mode='RMS',sidechain_reactivity_ms=3.,sidechain_lookahead_ms=2.,attack_threshold_db=thr,ratio=r,attack_time_ms=1.,release_time_ms=55.,knee_db=-6.)
komp=lambda thr,r,a=14.,b=140.: ayar('Compressor Mono',sidechain_mode='RMS',sidechain_reactivity_ms=12.,high_pass_filter_mode='12 dB/oct',high_pass_filter_frequency_hz=110.,attack_threshold_db=thr,ratio=r,attack_time_ms=a,release_time_ms=b,knee_db=-10.)
kapi=lambda: ayar('Gate Mono',curve_threshold_db=-52.,curve_zone_size_db=-10.,reduction_db=-12.,attack_ms=4.,release_ms=160.,hold_time_ms=60.,sidechain_lookahead_ms=4.)
oda=lambda **k: ek('DragonflyRoomReverb.vst3',**k)
TAT={
 # doğal: yalnız denge ve hafif sıkıştırma
 'a':lambda:[eq(('Hi-pass',65.,0.,.7),('Bell',420.,-1.5,1.),('Hi-shelf',9500.,5.,.6)),deess(),komp(-22.,1.8,20.,180.)],
 # yakın mikrofon (podcast): dolgun alt, öne çıkan söz, sıkı düzey, hafif lamba sıcaklığı
 'b':lambda:[kapi(),eq(('Hi-pass',60.,0.,.7),('Bell',115.,6.,.8),('Bell',330.,-3.,1.),('Bell',3000.,-1.5,.8),('Hi-shelf',9500.,4.5,.6)),deess(-25.,3.2),komp(-27.,3.6,8.,110.),komp(-20.,2.,25.,250.)],
 # belgesel: sıcak ton, küçük ahşap oda
 'c':lambda:[eq(('Hi-pass',60.,0.,.7),('Bell',180.,2.5,.7),('Bell',3200.,-2.5,.8),('Hi-shelf',9000.,3.,.6)),deess(),komp(-23.,2.2,18.,200.),
             oda(dry_level=100.,early_level=30.,early_send=30.,late_level=17.,size_m=14.,width=80.,predelay_ms=14.,decay_s=.6,diffuse=80.,high_cut_hz=7000.,early_damp_hz=6000.,late_damp_hz=5000.,low_cut_hz=140.)],
 # radyo: parlak, yoğun, çok bantlı sıkıştırma
 'd':lambda:[kapi(),eq(('Hi-pass',120.,0.,.7),('Bell',220.,-1.5,.9),('Bell',500.,-3.,.9),('Bell',3200.,4.5,.8),('Hi-shelf',8000.,6.,.6)),deess(-26.,3.6),
             ek('ZaMultiComp.vst3',crossover_freq_1_hz=250.,crossover_freq_2_hz=3200.,threshold_1_db=-28.,threshold_2_db=-28.,threshold_3_db=-34.,ratio1=4.,ratio2=3.5,ratio3=3.,attack1_ms=12.,attack2_ms=8.,attack3_ms=4.,release1_ms=120.,release2_ms=90.,release3_ms=70.,makeup_1_db=5.,makeup_2_db=5.,makeup_3_db=5.,zamcomp_1_on=1.,zamcomp_2_on=1.,zamcomp_3_on=1.),komp(-18.,2.5,5.,80.)],
}
def uygula(x,sr,tat,hedef=-16.):
    x=x.astype(np.float32); x=x*10**((-18-lufs(x,sr)[0])/20); r=np.sqrt((x**2).mean())
    for p in TAT[tat]():
        try: x=islet(p,x,sr)
        except Exception as e:
            n=int(.4*sr); y=p.process(np.stack([np.concatenate([x,np.zeros(n,np.float32)])]*2),sr,reset=True); x=y.mean(0)[:len(x)]
        q=np.sqrt((x**2).mean()); print(tat,getattr(p,'name',p),f'{20*np.log10(q/r+1e-9):.1f} dB',file=sys.stderr); x=x*r/max(q,1e-6)
    x=x*10**((hedef-lufs(x,sr)[0])/20)
    return islet(ayar('Limiter Mono',threshold_db=-2.,automatic_level_regulation=False,gain_boost=False,oversampling='Half x4/24 bit',lookahead_ms=5.,attack_time_ms=3.,release_time_ms=12.),x,sr)
if __name__=='__main__':
    x,sr=sf.read(sys.argv[1],dtype='float32')
    for t in sys.argv[3:] or 'abcd':
        y=uygula(x,sr,t); sf.write(f'{sys.argv[2]}{t}.wav',y,sr,subtype='PCM_24'); print(t,'LUFS, tepe',lufs(y,sr),flush=True)
