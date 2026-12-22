# NPCPolat.js — rahatDizilim() (satır 3373)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// i. botun 10'lu dizilimdeki yeri: satir = kaçıncı sıra, lat = yana kayma (son sıra da ortalanır)
function rahatDizilim(i, n)
{
    var satir = Math.floor(i / RAHAT_SIRA);
    var sutun = i % RAHAT_SIRA;
    var satirdaki = Math.min(RAHAT_SIRA, n - satir * RAHAT_SIRA);

    return {
        satir: satir,
        lat: (sutun - (satirdaki - 1) / 2) * RAHAT_ARALIK
    };
}
```
