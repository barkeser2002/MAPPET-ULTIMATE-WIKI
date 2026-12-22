# TasimaByPolat.js — listeOlustur() (satır 324)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
/* SNBT metinlerinden oluşan diziden INBTList üretir. */
function listeOlustur(metinler) {
    var gecici = mappet.createCompound("{L:[" + metinler.join(",") + "]}");
    return gecici.getList("L");
}
```
