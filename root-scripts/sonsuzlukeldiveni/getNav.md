# sonsuzlukeldiveni.js — getNav() (satır 1413)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("ts.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "eld", conf: 0 };

    return nav;
}
```
