# ceo_rulet_tek.js — odulEsyasi() (satır 122)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function odulEsyasi(o,c) {
    if(o.ozel==='fis')return chip(c,'slot');
    if(o.ozel==='ceo')return mappet.createItem(mappet.createCompound(POSTER_NBT).getCompound('Stack'));
    return mappet.createItemNBT(o.ozel==='kaybolma'?KAYBOLMA_NBT:o.nbt);
}
```
