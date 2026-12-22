# zamankontrol.js — hedefYasHesapla() (satır 952)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// mod 0: saniye, mod 1: blok. Kaç kare geriye gidileceğini döndürür.
function hedefYasHesapla(meta, arr, e, mod, miktar)
{
    var count = meta[1] | 0;
    var head = meta[0] | 0;
    var maksYas = count - 1;

    if (maksYas < 1) return 0;

    if (mod === 0) return Math.min(maksYas, Math.ceil(miktar * 20 / KAYIT_ARALIGI_TICK));

    var pos = e.getPosition();
    var dim = Number(e.getDimension());

    for (var a = 1; a <= maksYas; a++)
    {
        var i = slotAl(head, a) * KARE;

        if (arr[i + F_DIM] !== dim) return a - 1;       // boyut değişen yerden öteye geçilmez

        var dx = pos.x - arr[i + F_X], dy = pos.y - arr[i + F_Y], dz = pos.z - arr[i + F_Z];

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) >= miktar) return a;
    }

    return maksYas;
}
```
