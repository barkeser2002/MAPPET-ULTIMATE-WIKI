# lokipaket.js — imza() (satır 428)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Pozsuz imza: morph'un baskasi tarafindan degistirilip degistirilmedigini anlamak icin
function imza(snbt)
{
    snbt = animasyonSil(snbt);

    var a = poseAyir(snbt);

    return a === null ? snbt : a.once + "|" + a.sonra;
}
```
