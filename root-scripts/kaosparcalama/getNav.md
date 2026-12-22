# kaosparcalama.js — getNav() (satır 1339)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("zk.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "buyu" };

    return nav;
}
```
