# zihintasi.js — getNav() (satır 1267)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("zt.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "guc", d: {}, fields: [] };

    if (!nav.d) nav.d = {};
    if (!nav.fields) nav.fields = [];

    return nav;
}
```
