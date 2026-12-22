# simbiyotkubbe.js — getNav() (satır 1031)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("kb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { conf: 0 };

    return nav;
}
```
