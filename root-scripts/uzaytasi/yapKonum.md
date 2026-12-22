# uzaytasi.js — yapKonum() (satır 751)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapKonum(c, p, id)
{
    var k = konumBul(p, id);

    if (k === null) return { ok: false, mesaj: "Önce listeden bir konum seç." };

    gecmisEkle(p);
    isinlaKonuma(c, p, k);

    return { ok: true, mesaj: "'" + k.ad + "' konumuna ışınlandın" };
}
```
