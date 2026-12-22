# uzaytasi.js — dikeyGuvenli() (satır 354)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dikey güvenli zemin: ayak boş, kafa boş, altı dolu. yBas'tan yukarı sonra aşağı tarar; yoksa null
function dikeyGuvenli(w, x, z, yBas, enUst)
{
    var y;

    for (y = Math.max(6, Math.floor(yBas)); y <= enUst; y++)
    {
        if (!engelli(w, x, y, z) && !engelli(w, x, y + 1, z) && engelli(w, x, y - 1, z)) return y;
    }

    for (y = Math.floor(yBas) - 1; y >= 6; y--)
    {
        if (!engelli(w, x, y, z) && !engelli(w, x, y + 1, z) && engelli(w, x, y - 1, z)) return y;
    }

    return null;
}
```
