# soldierboy.js — yikimKuyrugu() (satır 1202)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function yikimKuyrugu(rec, r0, r1)
{
    var g = Math.floor(rec.gy);

    halkaSatirlari(rec, r0, r1, g - AYAR.yikimDerinlik, g + AYAR.yikimYukseklik[rec.lvl]);
}
```
