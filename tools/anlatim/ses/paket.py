"""Ders metni ve sesler → bootcamp/anlatim/<slug>.json ve <slug>/<sahne>.mp3. yap.mjs çağırır.
paket.py <slug|ortak> [--tat a] [--taslak]
Her sahne ve cevap ayrı ses dosyasıdır; tuş, tık ve mesaj seslerini sayfa kendisi çalar, yalnızca perdedeki canlandırmaların sesi içindedir."""
import sys,json,os,subprocess,argparse,hashlib,numpy as np,soundfile as sf
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G=A+'/.gecici'; SESLER=os.environ.get('ANLATIM_SES',A+'/.ses'); SR=48000; FPS=30
p=argparse.ArgumentParser(); p.add_argument('slug'); p.add_argument('--ses',default='ben'); p.add_argument('--tat',default='a'); p.add_argument('--taslak',action='store_true'); p.add_argument('--cikti',default=os.path.normpath(A+'/../../bootcamp/anlatim')); a=p.parse_args()
D=json.load(open(f'{G}/{a.slug}.json')); OUT=a.cikti; os.makedirs(f'{OUT}/{a.slug}',exist_ok=True)
if a.taslak and not os.environ.get('TASLAK_ZORLA') and os.path.exists(f'{OUT}/{a.slug}.json') and f'"ses":"{a.slug}/' in open(f'{OUT}/{a.slug}.json').read():
    print(a.slug,'zaten sesli, sessiz taslakla değiştirilmedi (gerekirse TASLAK_ZORLA=1)'); sys.exit(0)
ON,ART,ARA=.35,.75,.5      # sahne başı, sahne sonu, cümle arası en az sessizlik (sn)
yaz=lambda c:c if isinstance(c,str) else c['m']; oku=lambda c:c if isinstance(c,str) else (c.get('o') or c['m']); bek=lambda c:0 if isinstance(c,str) else (c.get('bekle') or 0)
def tahmin(C):
    r=[]
    for c in C:
        m=yaz(c); n=len(oku(c))/14.5+.15; w=m.split(); t=0; k=[]; top=sum(len(x)+1 for x in w)
        for x in w: d=n*(len(x)+1)/top; k.append([x,round(t,3),round(t+d,3)]); t+=d
        r.append(({'metin':m,'bas':0,'son':n,'kelimeler':k},None))
    return r
def sesli(s):
    from seslendir import parcala,anahtar
    r=[]
    for C in parcala(s['cumleler']):
        y=f"{SESLER}/{a.ses}/{anahtar(C,a.ses)}"; j=json.load(open(y+'.json')); x,_=sf.read(y+'.wav',dtype='float32'); e=np.convolve(np.abs(x),np.ones(960)/960,'same'); J=j['cumleler']; kes=[0]
        for u,v in zip(J,J[1:]): A,B=int((u['son']-.1)*SR),int((v['bas']+.1)*SR); kes.append(A+int(e[A:max(B,A+1)].argmin()))
        kes.append(len(x))
        for c,k0,k1 in zip(J,kes,kes[1:]):
            o=k0/SR; seg=x[k0:k1].copy(); n=min(len(seg)//2,int(.008*SR)); seg[:n]*=np.linspace(0,1,n); seg[-n:]*=np.linspace(1,0,n)
            r.append(({'metin':c['metin'],'bas':c['bas']-o,'son':c['son']-o,'kelimeler':[[w,b-o,z-o] for w,b,z in c['kelimeler']]},seg))
    return r

def dosya_adi(ad): return ad.replace('t:','c-')
S=[]; yer=[]; t=0.
for s in D['sahneler']:
    kare=round(t*FPS); t0=kare/FPS; u=s.get('on',ON if not s['ad'].startswith('t:') else .12); C=[]; eksik=False
    try: L=tahmin(s['cumleler']) if a.taslak else sesli(s)
    except FileNotFoundError: L=tahmin(s['cumleler']); eksik=True; print('SES YOK, tahmini zaman:',s['ad'])
    for c,(j,seg) in zip(s['cumleler'],L):
        bas=u-(j['bas'] if seg is not None else 0)
        if seg is not None: yer.append((t0+bas,seg))
        C.append({'metin':j['metin'],'bas':round(bas+j['bas'],3),'son':round(bas+j['son'],3),'kelimeler':[[w,round(bas+b,3),round(bas+z,3)] for w,b,z in j['kelimeler']]})
        u=bas+j['son']+ARA+bek(c)
    sure=round((u-ARA+s.get('art',ART if not s['ad'].startswith('t:') else .35))*FPS)
    q={k:v for k,v in s.items() if k not in('on','art','cumleler')}
    if not (a.taslak or eksik): q['ses']=f"{a.slug}/{dosya_adi(s['ad'])}.mp3"
    S.append({**q,'bas':kare,'sure':sure,'cumleler':C}); t=(kare+sure)/FPS
# perdedeki canlandırmaların efektleri ve zaman yazımının denetimi
gecici=f'{G}/{a.slug}-liste.json'
json.dump({'fps':FPS,'sahneler':[{'ad':s['ad'],'bas':s['bas'],'sure':s['sure'],'cumleler':s['cumleler'],'gorsel':s.get('perde',{}).get('gorsel',[]),'gecis':'kes'} for s in S],'isler':[s.get('i',[]) for s in S]},open(gecici,'w'),ensure_ascii=False)
r=subprocess.run(['node',f'{G}/liste.mjs',gecici],capture_output=True,text=True)
if r.returncode: sys.exit(r.stderr[-1500:])
EF=json.loads(r.stdout)['efekt']
os.makedirs(f'{OUT}/{a.slug}',exist_ok=True)
if yer:
    from tatlar import uygula
    N=int((t+1)*SR); x=np.zeros(N,np.float32)
    for b,seg in yer: i=max(0,int(b*SR)); x[i:i+len(seg)]+=seg[:N-i]
    x=uygula(x,SR,a.tat)
    DUZEY={'mesaj':.30,'tik':.34,'tus':.20,'kayma':.16,'kagit':.26,'klavye':.10,'dogru':.16,'yanlis':.30,'kutlama':.20}; ef={}
    for e in DUZEY:
        q=subprocess.run(['ffmpeg','-v','error','-i',f'{OUT}/efekt/{e}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; q=np.frombuffer(q,np.float32); ef[e]=q/np.abs(q).max()*DUZEY[e]
    sonra={}
    for f,e,*n in EF:
        if f-sonra.get(e,-99)<2: continue
        sonra[e]=f; q=ef[e]; i=int(f/FPS*SR)
        if e=='klavye':
            m=int(n[0]/FPS*SR); kay=(f*7919)%max(1,len(q)-m) if len(q)>m else 0; q=q[kay:kay+m].copy(); w=min(len(q)//2,960); q[-w:]*=np.linspace(1,0,w)
        q=q[:N-i]; x[i:i+len(q)]+=q
    x=np.clip(x,-.84,.84)
    for s in S:
        if 'ses' not in s: continue
        q=x[int(s['bas']/FPS*SR):int((s['bas']+s['sure'])/FPS*SR)].copy(); w=240; q[:w]*=np.linspace(0,1,w); q[-w:]*=np.linspace(1,0,w)
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','44100','-c:a','libmp3lame','-abr','1','-b:a','48k','-map_metadata','-1',f"{OUT}/{s['ses']}"],input=q.tobytes(),check=True)
def sade_(s): s=dict(s); s.pop('bas'); s['sure']=round(s['sure']/FPS,3); return s
akis=[sade_(s) for s in S if not s['ad'].startswith('t:')]; tepki={s['ad'][2:]:{k:v for k,v in sade_(s).items() if k!='ad'} for s in S if s['ad'].startswith('t:')}
veri={'bicim':2,'slug':a.slug,'fps':FPS,**({} if a.taslak else {'oz':hashlib.sha1(open(f'{G}/{a.slug}.json','rb').read()).hexdigest()[:12]}),**({} if a.slug=='ortak' else {'no':D['no'],'seviye':D['seviye'],'baslik':D['baslik'],'sure':round(sum(s['sure'] for s in akis),1),'akis':akis,'gorevler':D['gorevler']}),'tepki':tepki}
# Gösterinin hazır dünyası ("dunya": "meydan"): bloklar derse bir kez konur
adlar=sorted({s['ortam']['dunya'] for s in S if isinstance(s.get('ortam'),dict) and s['ortam'].get('dunya')})
if adlar:
    sys.path.insert(0,os.path.normpath(A+'/../site/bootcamp')); import dunyalar
    veri['dunyalar']={n:dunyalar.DUNYA[n]() for n in adlar}
json.dump(veri,open(f'{OUT}/{a.slug}.json','w'),ensure_ascii=False,separators=(',',':'))
if not a.taslak and any('ses' not in s for s in S): print('EKSİK SES',[s['ad'] for s in S if 'ses' not in s]); sys.exit(3)
print(a.slug,len(akis),'sahne',veri.get('sure','-'),'sn;',len(tepki),'cevap;',sum('ses' in s for s in S),'ses dosyası')
