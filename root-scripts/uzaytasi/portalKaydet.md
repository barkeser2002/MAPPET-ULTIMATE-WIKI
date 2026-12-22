# uzaytasi.js — portalKaydet() (satır 804)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalKaydet(c, p, a, b)
{
    var D = depo();
    var ay = portalAyar(p);
    var DA = Java.type("double[]");
    var d = new DA(16);
    var id = yeniId();

    d[0] = id;
    d[1] = a.d; d[2] = a.x; d[3] = a.y; d[4] = a.z; d[5] = a.yaw;
    d[6] = b.d; d[7] = b.x; d[8] = b.y; d[9] = b.z; d[10] = b.yaw;
    d[11] = PORTAL_SURELERI[ay.sure][1] > 0 ? simdi() + PORTAL_SURELERI[ay.sure][1] * 1000 : 0;
    d[12] = PORTAL_BOYUTLARI[ay.boyut][1];
    d[13] = ay.yon === 0 ? 1 : 0;
    d[14] = ay.erisim;
    d[15] = ayarSayi(p, "uz_efekt", 0);

    D.get("p").put(String(id), d);
    D.get("po").put(String(id), String(p.getName()));
    donguBaslat(c);

    return id;
}
```
