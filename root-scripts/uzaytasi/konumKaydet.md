# uzaytasi.js — konumKaydet() (satır 469)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function konumKaydet(p, ad)
{
    ad = temiz(ad, 20);

    if (!/^[A-Za-z0-9ÇĞİÖŞÜçğıöşü _\-]{2,20}$/.test(ad)) return "Ad 2-20 harf/rakam olmalı.";

    var l = konumlar(p);
    var k = konumAl(p);

    for (var i = 0; i < l.length; i++)
    {
        if (lc(l[i].ad) === lc(ad))
        {
            l[i].x = k.x; l[i].y = k.y; l[i].z = k.z; l[i].d = k.d; l[i].yaw = k.yaw; l[i].t = simdi();
            jYaz(p, "uz_konum", l);

            return "";
        }
    }

    if (l.length >= MAKS_KONUM) return "En fazla " + MAKS_KONUM + " konum kaydedebilirsin.";

    var id = ayarSayi(p, "uz_kseq", 0) + 1;

    ayarYaz(p, "uz_kseq", id);
    l.push({ id: id, ad: ad, x: k.x, y: k.y, z: k.z, d: k.d, yaw: k.yaw, t: simdi() });
    jYaz(p, "uz_konum", l);

    return "";
}
```
