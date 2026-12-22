# ceo_rulet_tek.js — draw() (satır 295)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](draw.md) · [sonraki](draw-3.md)

```javascript
        ring(g,224,105,80,0xff5b477b);text(g,'MERKEZ BANKASI: DRAMA REZERVI',224,17,gold);
        var angle=e*(Math.PI*14+(r.prize%2?Math.PI:0)),w=8+Math.abs(Math.cos(angle))*100;
        y=54-Math.sin(p*Math.PI)*35;
        for(i=0;i<6;i++)box(g,224-w/2+i,y+i,w,94,0xff89602e);
        g.gradient(224-w/2,y,w,88,gold,0xffffefab,false);
        if(w>35){text(g,Math.cos(angle)>=0?'YAZI':'TURA',224,y+34,0xff4b2f18);text(g,'✦',224,y+60,0xff4b2f18);}
        text(g,p===1?((r.prize%2?'TURA':'YAZI')+' ZARFI: '+ODULLER[r.prize].kisa):'Havada doner, butceyi yer.',224,187,gold);
    }else if(r.machine==='plinko'){
        panel(g,46,8,356,188,0xff72583e);
        for(i=0;i<6;i++)for(j=0;j<7;j++){x=68+j*46+(i%2)*12;y=29+i*21;box(g,x,y,5,5,gold);box(g,x+1,y+1,2,2,white);}
        win=r.prize%7;
        for(i=0;i<7;i++){panel(g,55+i*48,157,46,31,i===win&&p===1?gold:0xff36526e);text(g,prizeAt(r,i,7).kisa,78+i*48,174);}
        var row=p*7,local=row-Math.floor(row),dest=78+win*48;
        x=224+(dest-224)*p+Math.sin(Math.floor(row)*2.2)*30*Math.sin(p*Math.PI);
        y=14+p*142-Math.sin(local*Math.PI)*8*(1-p);panel(g,x-7,y-7,14,14,gold);text(g,'P',x,y,white);
        text(g,'PATATES YERCEKIMINE TESLIM',224,201,blue);
    }else if(r.machine==='at'){
        var names=['TERLIK','PATATES','MUDUR','TAVUK'];win=r.prize%4;
        for(i=0;i<4;i++){
            y=24+i*41;box(g,12,y+26,424,2,0xff65775a);box(g,12,y+29,424,10,i%2?0xff334c39:0xff283c30);
            text(g,names[i],45,y+8,blue);
            x=87+(i===win?302:243-i*9)*e+Math.sin(t*0.65+i)*12*Math.sin(p*Math.PI);
            var bounce=Math.abs(Math.sin(t*0.8+i))*5*(1-p);
```
