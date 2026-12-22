"""Anlatım sesini LSP'nin VST3 eklentileriyle temizler ve cilalar.
Zincir: Gate → Parametric Equalizer x8 → Compressor (ıslık bastırma) → Compressor → düzey → Limiter
Kullanım: cila.py girdi.wav çıktı.wav   ya da   from cila import cilala"""
import sys,os,subprocess,re,numpy as np,soundfile as sf,tempfile
from pedalboard import load_plugin
F='/usr/lib/vst3/lsp-plugins.vst3'
HEDEF=-16.0   # LUFS
def ayar(ad,**k):
    p=load_plugin(F,plugin_name=ad)
    for a,v in k.items():
        if a not in p.parameters: raise KeyError(f'{ad}: {a}; var olanlar: '+', '.join(x for x in p.parameters if a[:6] in x))
        setattr(p,a,v)
    return p
def eq(*suzgec):
    k={}
    for i,(tur,frek,kaz,q) in enumerate(suzgec): k.update({f'filter_type_{i}':tur,f'frequency_{i}_hz':frek,f'gain_{i}_db':kaz,f'quality_factor_{i}':q})
    return ayar('Parametric Equalizer x8 Mono',**k)
def zincir():
    return [
      ('gate',ayar('Gate Mono',curve_threshold_db=-52.,curve_zone_size_db=-10.,reduction_db=-14.,attack_ms=4.,release_ms=160.,hold_time_ms=60.,sidechain_lookahead_ms=4.)),
      ('eq',eq(('Hi-pass',72.,0.,.7),('Bell',130.,2.5,.8),('Bell',320.,-2.5,1.),('Bell',3600.,-3.,.9),('Hi-shelf',9000.,4.,.6))),
      ('deess',ayar('Compressor Mono',high_pass_filter_mode='24 dB/oct',high_pass_filter_frequency_hz=5200.,sidechain_mode='RMS',sidechain_reactivity_ms=3.,sidechain_lookahead_ms=2.,attack_threshold_db=-23.,ratio=2.6,attack_time_ms=1.,release_time_ms=55.,knee_db=-6.)),
      ('comp',ayar('Compressor Mono',sidechain_mode='RMS',sidechain_reactivity_ms=12.,high_pass_filter_mode='12 dB/oct',high_pass_filter_frequency_hz=110.,attack_threshold_db=-24.,ratio=2.8,attack_time_ms=14.,release_time_ms=140.,knee_db=-10.)),
    ]
def lufs(x,sr):
    r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS',r)[-1])
def islet(p,x,sr):
    """Eklentinin gecikmesini telafi ederek işler; sözcük zamanları kaymaz."""
    n=int(.25*sr); y=p.process(np.concatenate([x,np.zeros(n,np.float32)])[None].astype(np.float32),sr,reset=True)[0]
    return y[:len(x)] if len(y)>=len(x) else np.pad(y,(0,len(x)-len(y)))
_Z=None
def cilala(x,sr,rapor=False):
    global _Z
    if _Z is None: _Z=zincir()
    x=x.astype(np.float32); x=x*10**((-18-lufs(x,sr)[0])/20); x0=x
    for ad,p in _Z:
        y=islet(p,x,sr)
        if rapor:
            n=int(.02*sr); a=np.array([[np.sqrt((w[i:i+n]**2).mean()+1e-12) for i in range(0,len(x)-n,n)] for w in (x,y)]); d=20*np.log10(a[1]/a[0]); k=a[0]>.01
            print(f'  {ad}: konuşmada düzey farkı ort {d[k].mean():.1f} dB, en çok {d[k].min():.1f} dB',file=sys.stderr)
        x=y
    lag=np.argmax(np.correlate(x[sr:sr*3],x0[sr:sr*3],'full')[2*sr-2400:2*sr+2400])-2400+1 if len(x)>3*sr else 0
    if rapor: print('  gecikme',lag,'örnek',file=sys.stderr)
    x=x*10**((HEDEF-lufs(x,sr)[0])/20)
    lim=ayar('Limiter Mono',threshold_db=-2.,automatic_level_regulation=False,gain_boost=False,oversampling='Half x4/24 bit',lookahead_ms=5.,attack_time_ms=3.,release_time_ms=12.)
    x=islet(lim,x,sr)
    return x
if __name__=='__main__':
    x,sr=sf.read(sys.argv[1],dtype='float32'); y=cilala(x,sr,True); sf.write(sys.argv[2],y,sr,subtype='PCM_24'); print('önce',lufs(x,sr),'sonra',lufs(y,sr),file=sys.stderr)
