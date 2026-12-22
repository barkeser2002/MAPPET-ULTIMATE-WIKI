# amasyalimentalhistory.js — operatorMu() (satır 242)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function operatorMu(c, p)
{
    var ad = lc(p.getName());

    if (sahipMi(p)) return true;

    return AYAR.operatorYonetimi && (AYAR.operatorler.indexOf(ad) >= 0 || operatorler(c).indexOf(ad) >= 0);
}
```
