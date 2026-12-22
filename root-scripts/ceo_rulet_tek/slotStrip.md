# ceo_rulet_tek.js — slotStrip() (satır 213)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotStrip(ui,r){
    var i,o,x;
    for(i=0;i<40;i++){
        o=i===34?ODULLER[r.prize]:ODULLER[(i*7+r.prize+3)%ODULLER.length];
        if(r.prize!==0 && (i===33||i===35))o=ODULLER[0];
        x=i*70+156;
        var g=ui.graphics().id('h10_card_'+i).rx(0.5,x).ry(0.5,-52).wh(64,84);
        card(g,o,0,0,64,84);g.visible(x>=-224&&x<=224);
    }
    var mask=ui.graphics().rx(0.5,-224).ry(0.5,-58).wh(448,105);
    box(mask,0,0,64,105,DARK);box(mask,384,0,64,105,DARK);
    box(mask,223,0,2,102,GOLD);text(mask,'▼',224,4,GOLD);
    ui.label('§7Canta bandi degil, kader bandi.').rx(0.5,-210).ry(0.5,55).wh(420,20).labelAnchor(0.5,0.5);
}
```
