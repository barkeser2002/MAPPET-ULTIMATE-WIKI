# itaatamasyali.js — getNav() (satır 950)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("itaat.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "panel" };

    return nav;
}
```
