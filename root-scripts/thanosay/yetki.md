# thanosay.js — yetki() (satır 728)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktalari
function yetki(c, p)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(p.getName()))) return true;

    p.send("\u00a7c[HATA] Bu g\u00fcce eri\u015fimin yok! (Ad\u0131n: " + p.getName() + ")");

    return false;
}
```
