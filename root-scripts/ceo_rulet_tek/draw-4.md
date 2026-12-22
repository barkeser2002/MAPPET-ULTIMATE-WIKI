# ceo_rulet_tek.js — draw() (satır 295)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](draw-3.md) · [sonraki](draw-5.md)

```javascript
        panel(g,112,36,224,146,0xff798191);panel(g,123,45,202,128,0xff525b6b);
        var lift=ease(Math.max(0,(p-0.6)/0.4));
        for(i=0;i<8;i++){a=i*Math.PI/4+t/10;box(g,224+Math.cos(a)*70*lift,103+Math.sin(a)*65*lift,5,5,gold);}
        if(p>0.6)card(g,ODULLER[r.prize],190,65-25*lift,68,92);
        var door=202*(1-lift);panel(g,123,45,Math.max(6,door),128,0xff7c8595);
        if(lift<0.8){ring(g,123+door/2,107,25,white);a=e*Math.PI*10;box(g,123+door/2+Math.cos(a)*17,107+Math.sin(a)*17,7,7,gold);}
        for(i=0;i<3;i++){panel(g,170+i*38,181,32,19,0xff445064);text(g,p>0.6?'✓':String((Math.floor(t/4)+i*3)%10),186+i*38,191,p>0.6?0xff77ee99:gold);}
    }else if(r.machine==='cark'){
        win=r.prize%8;var rot=e*(Math.PI*10-win*Math.PI/4);
        ring(g,224,101,88,gold);ring(g,224,101,84,blue);
        for(i=0;i<8;i++){a=-Math.PI/2+i*Math.PI/4+rot;x=224+Math.cos(a)*64;y=101+Math.sin(a)*64;panel(g,x-31,y-12,62,24,i%2?0xff9d4b86:0xff386c92);text(g,prizeAt(r,i,8).kisa,x,y);}
        for(i=0;i<24;i++){a=i*Math.PI/12;box(g,224+Math.cos(a)*87,101+Math.sin(a)*87,4,4,(t+i)%6<3?gold:WHITE);}
        panel(g,204,83,40,36,gold);text(g,'IK',224,101);text(g,'▼',224,7,gold);
        text(g,p===1?'IBRE: '+prizeAt(r,win,8).kisa:'IK DEPARTMANI KADERINI CEVIRIYOR',224,198,gold);
    }else if(r.machine==='roket'){
        for(i=0;i<30;i++){x=(i*73)%440;y=(i*29+t*(1+e*5))%202;box(g,x,y,2,2+e*5,white);}
        panel(g,18,13,103,42,0xff425b79);text(g,'TAVUK-1',69,25,gold);text(g,Math.floor(e*200)+' UI km',69,43,blue);
        win=r.prize%5;
        for(i=0;i<5;i++){panel(g,164+i*53,14,50,25,i===win&&p===1?gold:0xff40536f);text(g,prizeAt(r,i,5).kisa,189+i*53,27);}
```
