# guctasi.js — authOf() (satır 321)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function authOf(c, pl)
{
    var cf = cfgGet(S(c));

    if (isAuth(cf, String(pl.getName()))) return null;

    return res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + pl.getName() + ")");
}
```
