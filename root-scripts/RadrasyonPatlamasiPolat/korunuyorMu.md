# RadrasyonPatlamasiPolat.js — korunuyorMu() (satır 96)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function korunuyorMu(id)
{
    var k = String(id).toLowerCase();

    for (var i = 0; i < KORUNANLAR.length; i++)
    {
        if (k.indexOf(KORUNANLAR[i]) >= 0) return true;
    }

    return false;
}
```
