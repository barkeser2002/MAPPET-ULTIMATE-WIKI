# ceo_rulet_tek.js — chip() (satır 95)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function chip(c,m) {
    var id=nextID(c), text=FIS_NBT;
    text=text.replace(/HitBlock:\{Blocks:\[\{[^}]*\}\]\}/,'HitBlock:{Blocks:[]}');
    text=text.replace(/Function:""/g,'Function:"'+m+'"');
    text=text.replace('tag:{','tag:{FisID:"'+id+'",Machine:"'+m+'",AthenaFis:"h10",');
    text=text.replace('Barış Slot Fişi','Athena '+m+' Fişi');
    var item=mappet.createItemNBT(text);
    c.getServer().getStates().setString('h10_chip_'+id,m);
    return item;
}
```
