# eldrixkorku.js — skinKutuphanesi() (satır 791)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kütüphane: hazır ayarlar + sunucuda kayıtlı olanlar
function skinKutuphanesi(c)
{
    var m = {};
    var i;

    for (i = 0; i < SKIN_ONAYARLARI.length; i++) m[String(SKIN_ONAYARLARI[i][0])] = String(SKIN_ONAYARLARI[i][1]);

    var kayit = jsonOku(sunucuState(c), K_SKIN, {});

    for (var k in kayit) m[k] = String(kayit[k]);

    return m;
}
```
