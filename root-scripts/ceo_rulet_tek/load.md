# ceo_rulet_tek.js — load() (satır 127)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function load(p) {
    var text=String(p.getStates().getString('h10_pending'));
    if(!text)return null;
    try{return JSON.parse(text);}catch(e){throw new Error('Bozuk bekleyen sonuc: yetkili kontrolu gerekli.');}
}
```
