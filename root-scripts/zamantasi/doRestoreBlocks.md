# zamantasi.js — doRestoreBlocks() (satır 1399)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function doRestoreBlocks(c, s, st)
{
    var n = restoreAllBlocks(s.getName());

    return n > 0 ? "Bloklar geri alınıyor (" + n + ")." : "Geri alınacak blok değişikliği yok.";
}
```
