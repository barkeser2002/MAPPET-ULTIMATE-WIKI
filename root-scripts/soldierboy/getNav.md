# soldierboy.js — getNav() (satır 1606)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("sb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "rek" };

    return nav;
}
```
