# Titanpoweramasyali.js — yetkiKontrol() (satır 181)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ac / kapat
function yetkiKontrol(c, p)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(p.getName()))) return true;

    p.send("\u00a7c[HATA] Titan Power'\u0131 kullanma yetkin yok! (Ad\u0131n: " + p.getName() + ")");

    return false;
}
```
