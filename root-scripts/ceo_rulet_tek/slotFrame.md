# ceo_rulet_tek.js — slotFrame() (satır 227)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotFrame(u,r,p){
    var scroll=-156+(34*70+32+156)*ease(p),i,x;
    for(i=0;i<40;i++){x=i*70-scroll;var g=u.get('h10_card_'+i);g.rx(0.5,Math.round(x));g.visible(x>=-224&&x+64<=224);}
    return Math.floor((scroll+3)/70);
}
```
