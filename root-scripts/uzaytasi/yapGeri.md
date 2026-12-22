# uzaytasi.js — yapGeri() (satır 763)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapGeri(c, p)
{
    var l = jOku(p, "uz_gecmis", []);

    if (l.length === 0) return { ok: false, mesaj: "Geri dönülecek bir konum yok." };

    var k = l.pop();

    jYaz(p, "uz_gecmis", l);
    isinlaKonuma(c, p, k);

    return { ok: true, mesaj: "Önceki konuma döndün" };
}
```
