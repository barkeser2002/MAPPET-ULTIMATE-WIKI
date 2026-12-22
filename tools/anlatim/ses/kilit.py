"""Ses örneğini kilitler ve açar. Örnek depoda yalnızca kilitli durur (ses/ornek.kilit).
Parola GitHub'daki SES_ANAHTARI sırrıdır; ondan bir anahtar çifti türer. Kilitlemek için açık yarısı yeter, açmak için parola gerekir.
  kilit.py acik                      paroladan türeyen açık anahtarı yazar (gizli değildir)
  kilit.py kilitle <açık> <klasör>   klasördeki örneği ses/ornek.kilit yapar
  kilit.py ac <klasör>               ses/ornek.kilit dosyasını klasöre açar"""
import sys,os,io,json,tarfile
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey as Ozel,X25519PublicKey as Acik
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives.kdf.scrypt import Scrypt
from cryptography.hazmat.primitives import hashes
DOSYA=os.path.dirname(os.path.abspath(__file__))+'/ornek.kilit'; TUZ=b'mappet-ultimate-wiki/anlatim/ses-ornegi/1'
def ozel():
    p=os.environ.get('SES_ANAHTARI','').strip()
    if not p: sys.exit('SES_ANAHTARI yok. Settings > Secrets and variables > Actions altında ekle.')
    if len(p)<24: sys.exit('SES_ANAHTARI kısa: en az 24, tercihen 40 rastgele harf ve rakam olmalı.')
    return Ozel.from_private_bytes(Scrypt(salt=TUZ,length=32,n=2**17,r=8,p=1).derive(p.encode()))
def anahtar(ortak,gonderen,alan): return AESGCM(HKDF(hashes.SHA256(),32,salt=gonderen+alan,info=TUZ).derive(ortak))
def main(is_,*a):
    if is_=='acik': print(ozel().public_key().public_bytes_raw().hex()); return
    if is_=='kilitle':
        alan=bytes.fromhex(a[0]); R=json.load(open(a[1]+'/ref.json'))['ben']; b=io.BytesIO()
        with tarfile.open(fileobj=b,mode='w:gz') as t:
            for ad in ('ref.json',*dict.fromkeys(R[:2])): t.add(f'{a[1]}/{ad}',ad,filter=lambda i:(setattr(i,'mtime',0),setattr(i,'uname',''),setattr(i,'gname',''),setattr(i,'uid',0),setattr(i,'gid',0),i)[-1])
        g=Ozel.generate(); gp=g.public_key().public_bytes_raw(); n=os.urandom(12)
        open(DOSYA,'wb').write(b'AK1'+alan+gp+n+anahtar(g.exchange(Acik.from_public_bytes(alan)),gp,alan).encrypt(n,b.getvalue(),None)); return
    if is_=='ac':
        v=open(DOSYA,'rb').read(); alan,gp,n,s=v[3:35],v[35:67],v[67:79],v[79:]; k=ozel()
        if v[:3]!=b'AK1' or k.public_key().public_bytes_raw()!=alan: sys.exit('ornek.kilit bu parolayla kilitlenmemiş.')
        os.makedirs(a[0],mode=0o700,exist_ok=True)
        with tarfile.open(fileobj=io.BytesIO(anahtar(k.exchange(Acik.from_public_bytes(gp)),gp,alan).decrypt(n,s,None))) as t: t.extractall(a[0],filter='data')
        return
    sys.exit(__doc__)
if __name__=='__main__': main(*sys.argv[1:] or ['yardim'])
