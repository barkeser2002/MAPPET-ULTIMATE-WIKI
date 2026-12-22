# DwayneItem.js — bilgi() (satır 44)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuya sohbet yazisi gondermez (sessiz). Hatalar sunucu logunda kalir.
function bilgi(p, mesaj)
{
    if (!DEBUG) return;

    try { p.send(mesaj); } catch (e) {}
}
```
