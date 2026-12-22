# ceo_rulet_tek.js — draw() (satır 295)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](draw-4.md)

```javascript
        var launch=ease(Math.max(0,(p-0.2)/0.8));y=136-launch*86;x=224+Math.sin(t/3)*6*Math.sin(p*Math.PI);
        for(i=0;i<8;i++)box(g,x-16-i*3,y+48+i*4,32+i*6,3,0xff464b58);
        box(g,x-9,y+46,18,16+t%9,0xffff753b);box(g,x-4,y+46,8,10+t%7,gold);
        panel(g,x-16,y,32,48,white);box(g,x-10,y-11,20,11,gold);box(g,x-5,y-18,10,7,gold);
        box(g,x-26,y+30,10,22,0xffda4c55);box(g,x+16,y+30,10,22,0xffda4c55);
        panel(g,x-7,y+10,14,14,blue);text(g,'T',x,y+34,DARK);
        if(p===1){card(g,ODULLER[r.prize],338,76,64,84);text(g,'KARGO TESLIM!',370,173,gold);}
        text(g,p<0.2?'MOTORLAR ISINIYOR...':'OYUNCU YERDE • TAVUK YORUNGEDE',224,198,gold);
    }
    if(t<=24){panel(g,194,73,60,55,gold);text(g,String(3-Math.floor((t-1)/8)),224,100,gold);}
}
```
