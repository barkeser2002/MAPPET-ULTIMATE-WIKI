# amasyalienerjiisini.js — getNav() (satır 1178)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function getNav(p)
{
    var raw = mappet.get("eb.nav." + lc(p.getName()));
    var nav = null;

    try { nav = JSON.parse(String(raw)); } catch (err) { nav = null; }

    if (!nav || typeof nav !== "object") nav = { tab: "ctl" };

    return nav;
}
```
