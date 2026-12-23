"""Ders metnini seslendirir, dinleyip denetler, sözcük zamanlarını çıkarır.
Kullanım: seslendir.py <slug> [sahne adları...] [--yeniden]   önce: node yap.mjs --metin <slug>. Var olan parçalar atlanır.
Ses örneği depoda durmaz: ANLATIM_REF klasöründe r32.wav, p32.wav ve ref.json {"ben": ["r32.wav", "p32.wav", "p32.wav içinde okunan metin"]}.
Üretilen parçalar ANLATIM_SES klasörüne yazılır (yoksa tools/anlatim/.ses)."""
import sys,json,time,re,difflib,subprocess,os,hashlib,numpy as np,soundfile as sf
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SESLER=os.environ.get('ANLATIM_SES',A+'/.ses'); SES=48000; DENEME=3; TABAN=.85 # bunun altındaki cümle anlaşılmıyordur: ders yayınlanmaz, yeniden çalıştırınca yeniden üretilir
kc=lambda s:s.replace('I','ı').replace('İ','i').lower()
ES={'fankşın':'function','meyn':'main','ritörn':'return','steyt':'state','els':'else','taytıl':'title','ekşın':'action','muppet':'mappet','skrip':'scrip','iks':'x','eyç':'h','pi':'p','skeyl':'scale','setings':'settings','tru':'true','foz':'false','fols':'false'}
BIR=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz']; ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan']
SIRA={'sıfır':'ıncı','bir':'inci','iki':'nci','üç':'üncü','dört':'üncü','beş':'inci','altı':'ncı','yedi':'nci','sekiz':'inci','dokuz':'uncu','on':'uncu','yirmi':'nci','otuz':'uncu','kırk':'ıncı','elli':'nci','altmış':'ıncı','yetmiş':'inci','seksen':'inci','doksan':'ıncı','yüz':'üncü','bin':'inci'}
def sayi(n,sira=False):
    """105 → yüz beş; dinleyen program sayıları rakamla yazar, metinde yazıyla durur"""
    n=int(n); l=[]
    if n>=1000000: return str(n)
    if n>=1000: l+=[*(sayi(n//1000).split() if n>=2000 else []),'bin']; n%=1000
    if n>=100: l+=[*([BIR[n//100]] if n>=200 else []),'yüz']; n%=100
    if n>=10: l.append(ON[n//10]); n%=10
    if n or not l: l.append(BIR[n])
    if sira: l[-1]=('dörd' if l[-1]=='dört' else l[-1])+SIRA[l[-1]]
    return ' '.join(l)
def sade(s,sonra=''):
    """Karşılaştırma için sözcüğün yalın hali. sonra: "3. satır" ile cümle sonundaki "3." ayrılsın diye sıradaki sözcük"""
    if re.search(r'[\d%]',s):
        if re.fullmatch(r'\d+\.',s) and sonra[:1].islower(): s=sayi(s[:-1],True)
        s=re.sub(r'(?<=\d)\.(?=\d{3}(?!\d))','',s).replace('%','yüzde ')
        s=re.sub(r'(\d)[.](\d)',r'\1 nokta \2',s); s=re.sub(r'(\d),(\d)',r'\1 virgül \2',s)
        s=re.sub(r'^\.(?=\d)','nokta ',s) # "0 .08" iki sözcük gelir
        s=re.sub(r'\d+',lambda m:' '.join(['sıfır']*(len(m[0])-len(m[0].lstrip('0'))-(not m[0].strip('0')))+[sayi(m[0])]),s)
    s=re.sub(r'[^\w]','',kc(s))
    if s in ES: return ES[s]
    for a,b in ES.items():
        if not a.isdigit(): s=s.replace(a,b) if len(a)>4 else s
    return s
sadeler=lambda l:[sade(w,n) for w,n in zip(l,[*l[1:],''])]
oku=lambda c:c if isinstance(c,str) else c.get('o',c['m'])
yaz=lambda c:c if isinstance(c,str) else c['m']
def dinle(x):
    y=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SES),'-ac','1','-i','-','-ar','16000','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout
    s,_=W.transcribe(np.frombuffer(y,np.float32),language='tr',beam_size=3,word_timestamps=True,condition_on_previous_text=False)
    return [(w.word.strip(),w.start,w.end) for q in s for w in q.words]
def puan(metin,kel):
    # Dinleyen program "nokta" sözcüğünü çoğu kez "." diye yazar: iki taraftan da çıkar
    a,b=(''.join(sadeler(l)).replace('nokta','') for l in (metin.split(),[w for w,_,_ in kel]))
    return difflib.SequenceMatcher(None,a,b,autojunk=False).ratio()
def en_yakin(C,kel):
    """İngilizce sözcüğü dinleyen program özgün yazar (trensişın → transition): okunuşu da yazılışı da denenir.
    Puanı ve hizalanacak cümleleri verir."""
    o=puan(metni(C),kel); y=puan(' '.join(yaz(c) for c in C),kel)
    return (y,[yaz(c) for c in C]) if y>o else (o,C)
def hizala(cumleler,kel,sure):
    """Metindeki her sözcüğe, dinlenen sözcüklerin harf hizasından zaman verir."""
    b='';bt=[]
    for (w,s,e),q in zip(kel,sadeler([w for w,_,_ in kel])):
        for i,ch in enumerate(q): b+=ch; bt.append((s+(e-s)*i/len(q),s+(e-s)*(i+1)/len(q)))
    a='';sah=[]
    for ci,c in enumerate(cumleler):
        for wi,q in enumerate(sadeler(oku(c).split())):
            for ch in q: a+=ch; sah.append((ci,wi))
    t=[None]*len(a)
    for i,j,n in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for k in range(n): t[i+k]=bt[j+k]
    bil=[(i,x) for i,x in enumerate(t) if x]
    xs=[i for i,_ in bil]
    T0=np.interp(range(len(a)),xs,[x[0] for _,x in bil]); T1=np.interp(range(len(a)),xs,[x[1] for _,x in bil])
    cik=[]
    for ci,c in enumerate(cumleler):
        ok=oku(c).split(); mk=yaz(c).split(); z=[]
        for wi in range(len(ok)):
            ix=[i for i,q in enumerate(sah) if q==(ci,wi)]
            z.append((float(T0[ix[0]]),float(T1[ix[-1]])) if ix else (z[-1][1],z[-1][1]))
        kel2=[[w,round(z[min(len(z)-1,int(i*len(z)/len(mk)))][0],3),round(z[min(len(z)-1,int(i*len(z)/len(mk)))][1],3)] for i,w in enumerate(mk)]
        cik.append({'metin':yaz(c),'bas':kel2[0][1],'son':kel2[-1][2],'kelimeler':kel2})
    return cik
def kirp(x):
    e=np.convolve(np.abs(x),np.ones(480)/480,'same'); ix=np.where(e>0.006)[0]
    return x[max(0,ix[0]-int(.06*SES)):min(len(x),ix[-1]+int(.16*SES))] if len(ix) else x
def parcala(C,ust=210):
    P=[[]]
    for c in C:
        if P[-1] and sum(len(oku(x)) for x in P[-1])+len(oku(c))>ust: P.append([])
        P[-1].append(c)
    return P
metni=lambda C:' '.join(oku(c) for c in C).replace('’',"'")
anahtar=lambda C,ses:hashlib.md5((metni(C)+ses).encode()).hexdigest()[:10]
if __name__=='__main__':
  import torch
  from faster_whisper import WhisperModel
  from hizli import yukle
  slug=sys.argv[1]; ses=os.environ.get('ANLATIM_KIM','ben'); yalniz=set(x for x in sys.argv[2:] if x[0]!='-'); yeni='--yeniden' in sys.argv
  D=json.load(open(f'{A}/.gecici/{slug}.json')); os.makedirs(f'{SESLER}/{ses}',exist_ok=True)
  R=os.environ['ANLATIM_REF']; REF,ONC,RT=json.load(open(R+'/ref.json'))[ses]; REF,ONC=f'{R}/{REF}',f'{R}/{ONC}'
  W=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4); M=None; DUSUK=[]
  for s in D['sahneler']:
    if yalniz and s['ad'] not in yalniz: continue
    for pi,C in enumerate(parcala(s['cumleler'])):
      metin=metni(C); oz=anahtar(C,ses); yol=f"{SESLER}/{ses}/{oz}"
      if os.path.exists(yol+'.json') and not yeni and json.load(open(yol+'.json'))['puan']>=TABAN: continue
      if M is None: M=yukle(4)
      iyi=None; ek=int(time.time())%1000 if yeni or os.path.exists(yol+'.json') else 0
      for d in range(DENEME*2):
        if d>=DENEME and iyi[0]>=TABAN: break # yalnız anlaşılmayan cümle üç kez daha denenir
        tohum=int(oz,16)%10000+d+ek; torch.manual_seed(tohum); np.random.seed(tohum); t=time.time()
        x=M.generate(text=metin,prompt_wav_path=ONC,prompt_text=RT,reference_wav_path=REF,cfg_value=2.0,inference_timesteps=10,max_len=int(len(metin)*1.15)+25)
        x=kirp(np.asarray(x,np.float32)); k=dinle(x); p,h=en_yakin(C,k); hiz=len(metin)/(len(x)/SES)
        print(s['ad'],pi,'deneme',d+1,'puan',round(p,3),'süre',round(len(x)/SES,1),'harf/sn',round(hiz,1),'geçen',round(time.time()-t),'|',' '.join(w for w,_,_ in k),flush=True)
        q=p-(.05 if hiz>19 or hiz<10 else 0)
        if iyi is None or q>iyi[0]: iyi=(q,x,k,h)
        if q>=.97: break
      p,x,k,h=iyi
      if p<.93: DUSUK.append((round(p,2),s['ad'],metin,' '.join(w for w,_,_ in k)))
      sf.write(yol+'.wav',x,SES)
      json.dump({'metin':metin,'puan':p,'sure':len(x)/SES,'cumleler':hizala(h,k,len(x)/SES)},open(yol+'.json','w'),ensure_ascii=False,indent=1)
  for d in sorted(DUSUK): print('DÜŞÜK PUAN',*d,sep=' | ',flush=True)
  if DUSUK and min(DUSUK)[0]<TABAN: sys.exit(f'{slug}: anlaşılmayan cümle var, metnini ya da okunuşunu düzelt.')
  print('BİTTİ',slug,flush=True)
