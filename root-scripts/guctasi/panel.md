# guctasi.js — panel() (satır 1656)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function panel(c)
{
    var p = c.getSubject();
    var cf = cfgGet(S(c));

    if (!isAuth(cf, String(p.getName())))
    {
        say(p, res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + p.getName() + ")"));

        return;
    }

    render(c, p);
}
```
