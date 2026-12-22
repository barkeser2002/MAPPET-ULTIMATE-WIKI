# ceo_rulet_tek.js — card() (satır 186)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function card(g,o,x,y,w,h){
    panel(g,x,y,w,h,o.renk);
    if(o.ozel==='ceo'){box(g,x+2,y+2,w-4,h-4,0xff1a1406);g.image(POSTER_URL,x+4,y+4,w-8,h-22);}
    else {g.gradient(x+3,y+3,w-6,h-6,0xff171927,o.renk,false);text(g,'✦',x+w/2,y+h/2-15,GOLD);}
    box(g,x,y+h-4,w,4,o.renk);text(g,o.kisa,x+w/2,y+h-12);
}
```
