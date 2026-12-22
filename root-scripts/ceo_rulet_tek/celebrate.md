# ceo_rulet_tek.js — celebrate() (satır 282)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function celebrate(g,r,t){
    g.removeAll();var i,x,y,o=ODULLER[r.prize];
    for(i=0;i<24;i++){x=(i*71+t*(i%2?2:-2)+896)%448;y=(i*23+t*(1+i%3))%206;box(g,x,y,3,5,i%3===0?GOLD:(i%3===1?BLUE:o.renk));}
    panel(g,54,61,340,74,o.renk);text(g,'✦ '+o.ad+' ✦',224,83,GOLD);text(g,o.mesaj,224,110);
}
```
