# ceo_rulet_tek.js — draw() (satır 295)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](draw-2.md) · [sonraki](draw-4.md)

```javascript
            box(g,x,y-bounce,27,14,i===win?gold:0xffb98961);box(g,x+23,y-13-bounce,9,19,0xffdcc2a0);box(g,x+29,y-14-bounce,10,9,0xffdcc2a0);
            box(g,x+25,y-17-bounce,3,6,gold);box(g,x+32,y-11-bounce,2,2,DARK);
            for(j=0;j<2;j++){box(g,x+4+j*16+Math.sin(t+j*3)*3*(1-p),y+14-bounce,4,11,white);}
            for(j=0;j<3;j++)box(g,x-8-j*7,y+20+j%2*3,4,2,0xff8c9a7a);
            text(g,prizeAt(r,i,4).kisa,154+i*55,199,i===win?gold:white);
        }
        for(i=0;i<16;i++)box(g,421+(i%2)*6,10+Math.floor(i/2)*22,6,11,i%3?white:DARK);
        text(g,p===1?names[win]+' BURUN FARKIYLA!':'TERLIK HIPODROMU • SON DUZLUK',224,8,gold);
    }else if(r.machine==='balik'){
        g.gradient(0,66,448,140,0xff236a85,0xff0d253f,false);
        for(i=0;i<12;i++){x=(i*43+t*2)%448;y=77+i%4*24;box(g,x,y,25,2,blue);}
        for(i=0;i<7;i++){x=(i*81+t*(i%2?1:-1)+448)%448;y=110+i%3*28;box(g,x,y,18,7,i%2?gold:0xff9a8ed9);box(g,x+17,y-3,5,13,blue);box(g,x+3,y+2,2,2,white);}
        box(g,30,25,100,4,0xffa2714b);box(g,125,25,8,30,0xffa2714b);
        var drop=Math.min(p/0.48,1),pull=Math.max(0,(p-0.65)/0.35);
        x=242+Math.sin(t/7)*8*(1-p);y=27+drop*103-pull*100;
        box(g,132,27,x-132,1,white);box(g,x,27,1,Math.max(2,y-27),white);box(g,x-4,y,9,7,gold);
        if(p>0.65){panel(g,x-31,y+10,64,64,ODULLER[r.prize].renk);text(g,ODULLER[r.prize].kisa,x+1,y+43);}
        for(i=0;i<4;i++){a=t/8+i;ring(g,x,129,8+i*5+Math.sin(a)*3,0xff4f9aaf);}
        text(g,p>0.65?'OLTADA: '+ODULLER[r.prize].kisa:'CORAP AVCISI • SAMANDIRAYA BAK',224,196,gold);
    }else if(r.machine==='kasa'){
        text(g,'CEO KASASI • SIFRE: PATATES123',224,12,gold);
```
