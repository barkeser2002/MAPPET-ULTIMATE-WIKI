# uzaytasi.js — portalBListesi() (satır 1857)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN: PORTALLAR
// =====================================================================
function portalBListesi(p)
{
    var l = [{ label: "2. noktayı sonra koyacağım", key: "bekle" }];

    for (var i = 0; i < BOYUTLAR.length; i++) l.push({ label: "Boyut: " + BOYUTLAR[i][0], key: "boyut:" + BOYUTLAR[i][1] });

    var k = konumlar(p);

    for (var j = 0; j < k.length; j++) l.push({ label: "Konum: " + k[j].ad, key: "konum:" + k[j].id });

    return l;
}
```
