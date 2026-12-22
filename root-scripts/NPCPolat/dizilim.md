# NPCPolat.js — dizilim() (satır 564)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// i. botun sıra yeri: derin = ilk sıradan ne kadar geride, lat = yana kayma
// SIRA_BOT'lu (4'lü) askeri dizilim; son satır da ortalanır
function dizilim(i, n)
{
    var satir = Math.floor(i / SIRA_BOT);
    var sutun = i % SIRA_BOT;
    var satirdaki = Math.min(SIRA_BOT, n - satir * SIRA_BOT);

    return {
        satir: satir,
        lat: (sutun - (satirdaki - 1) / 2) * ARALIK
    };
}
```
