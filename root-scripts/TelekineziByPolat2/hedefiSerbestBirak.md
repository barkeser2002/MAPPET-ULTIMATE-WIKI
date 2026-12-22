# TelekineziByPolat2.js — hedefiSerbestBirak() (satır 218)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefiSerbestBirak(hedef, renkler)
{
    if (!hedef) return;

    try { hedef.setNoGravity(false); } catch (e) {}

    birakmaEfekti(hedef, renkler);
}
```
