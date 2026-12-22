# spatial_interference.js — bolgeOlustur() (satır 276)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bolgeOlustur(c, v, p)
{
    if (v.zonlar.length >= MAKS_BOLGE) return null;

    var pos = p.getPosition();

    v.sayac += 1;

    var z = {
        id: "z" + v.sayac,
        ad: "Bölge " + v.sayac,
        dim: Number(p.getDimension()),
        sek: "kure",
        x: Math.round(Number(pos.x)),
        y: Math.round(Number(pos.y)),
        z: Math.round(Number(pos.z)),
        r: 8, hx: 8, hy: 6, hz: 8,
        aktif: true, sid: 3, sik: 3,
        ekran: true, ses: true, kod: true, titre: true, bulanti: false, parc: true,
        giris: "SİNYAL KAYBI"
    };

    v.zonlar.push(z);

    return z;
}
```
