"""Çekilen kareleri tek resimde birleştirir: pafta.py <önek> [sütun] [genişlik] [ilk-son]"""
import sys,glob,os
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/.gecici/kare'
from PIL import Image
F=sorted(glob.glob(f'{K}/{sys.argv[1]}-*.jpg')); n=int(sys.argv[2]) if len(sys.argv)>2 else 3; w=int(sys.argv[3]) if len(sys.argv)>3 else 660
if len(sys.argv)>4: a,b=map(int,sys.argv[4].split('-')); F=F[a-1:b]
o=Image.open(F[0]); h=w*o.height//o.width
W=Image.new('RGB',(n*(w+6),((len(F)+n-1)//n)*(h+6)),'#a33')
for i,f in enumerate(F): W.paste(Image.open(f).resize((w,h)),((i%n)*(w+6),(i//n)*(h+6)))
W.save(f'{K}/_{sys.argv[1]}.jpg',quality=82)
