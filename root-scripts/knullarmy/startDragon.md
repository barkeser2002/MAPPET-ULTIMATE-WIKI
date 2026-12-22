# knullarmy.js — startDragon() (satır 620)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  SİMBİYOT EJDERHASI (parçacık)
// ---------------------------------------------------------------------
function startDragon(c, s, a)
{
    if (a.dragon) return "[cEjderha zaten havada.";

    a.dragon = { t: 0 };
    a.size = Math.max(a.size, 1);
    ensureLoop(c);

    return "[5Simbiyot Ejderhası yükseliyor...";
}
```
