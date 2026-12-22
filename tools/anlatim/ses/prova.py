"""Prova kaydı için ses örneği hazırlar: gerçek örneğin yerine, sitede zaten yayında olan 1. dersin bir sahnesini kullanır.
  prova.py <klasör>   klasöre r32.wav, p32.wav ve ref.json yazar; ANLATIM_REF bu klasörü gösterir"""
import sys,os,json,subprocess
C=os.path.dirname(os.path.abspath(__file__))+'/../../../bootcamp/anlatim'; DERS='panel-ve-ilk-calistirma'
def main(hedef):
    s=next(x for x in json.load(open(f'{C}/{DERS}.json'))['akis'] if x['ad']=='nedir'); os.makedirs(hedef,exist_ok=True)
    n=next(i for i,c in enumerate(s['cumleler']) if c['son']>7); son=(s['cumleler'][n]['son']+s['cumleler'][n+1]['bas'])/2   # 7 saniyeyi geçen ilk cümleye kadar
    for ad in ('r32.wav','p32.wav'): subprocess.run(['ffmpeg','-v','error','-y','-i',f"{C}/{s['ses']}",'-t',f'{son:.2f}','-ac','1','-ar','48000',f'{hedef}/{ad}'],check=True)
    json.dump({'ben':['r32.wav','p32.wav',' '.join(c['metin'] for c in s['cumleler'][:n+1])]},open(f'{hedef}/ref.json','w'),ensure_ascii=False)
if __name__=='__main__':
    if len(sys.argv)<2: sys.exit(__doc__)
    main(sys.argv[1])
