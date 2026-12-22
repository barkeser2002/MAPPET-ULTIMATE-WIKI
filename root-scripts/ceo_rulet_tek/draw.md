# ceo_rulet_tek.js — draw() (satır 295)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](draw-2.md)

```javascript
function draw(g,r,p,t){
    g.removeAll();g.gradient(0,0,448,206,DARK,0xff202940,false);
    var e=ease(p),i,j,a,x,y,k,win,face,base,white=WHITE,gold=GOLD,blue=BLUE;
    for(i=0;i<14;i++)box(g,(i*79)%448,(i*37+t/3)%206,1,1,0xff50566a);
    if(r.machine==='slot'){
        text(g,'§6§lATHENA RULETI',224,16,gold);panel(g,60,40,328,105,0xff66573a);
        text(g,'40 KART • TEK KADER • TEK FIS',224,184,blue);
    }else if(r.machine==='rulet'){
        ring(g,224,100,87,gold);ring(g,224,100,82,0xff786240);
        win=r.prize%12;
        for(i=0;i<12;i++){a=-Math.PI/2+i*Math.PI/6;panel(g,224+Math.cos(a)*71-23,100+Math.sin(a)*71-10,46,20,i%2?0xffae3846:0xff346858);text(g,prizeAt(r,i,12).kisa,224+Math.cos(a)*71,100+Math.sin(a)*71);}
        a=-Math.PI/2+e*(Math.PI*8+win*Math.PI/6);
        for(i=0;i<20;i++){x=224+Math.cos(a)*i*2.8;y=100+Math.sin(a)*i*2.8;box(g,x,y,3,3,gold);}
        panel(g,194,84,60,30,gold);text(g,'CEO',224,99,gold);
        text(g,p===1?'KAZANAN: '+prizeAt(r,win,12).kisa:'YONETIM KURULU DONUYOR',224,196,blue);
    }else if(r.machine==='zar'){
        panel(g,38,35,372,136,0xff497a65);box(g,45,42,358,122,0xff193b35);
        y=65-Math.abs(Math.sin(p*Math.PI*8))*43*(1-p);
        face=p===1?Math.floor(r.prize/6)+1:1+Math.floor(t/3)%6;pip(g,133+Math.sin(t)*5*(1-p),y,face);
        base=p===1?1+r.prize%6:1+Math.floor(t/4+2)%6;pip(g,246+Math.cos(t)*5*(1-p),y+Math.sin(p*18)*12*(1-p),base);
        text(g,'ZAR BAKANLIGI • KADER MASASI',224,19,gold);
        text(g,p===1?'KOMBİNASYON '+face+' / '+base+' = '+ODULLER[r.prize].kisa:'Takla atan zarlar mesai istiyor...',224,187,gold);
    }else if(r.machine==='yazi'){
```
