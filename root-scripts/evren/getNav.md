# evren.js — getNav() (satır 1195)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GEZİNME DURUMU
// ---------------------------------------------------------------------
function getNav(p)
{
    var nav = jparse(mappet.get("ev.nav." + nk(p.getName())), null);

    if (!nav || typeof nav !== "object") nav = { scr: "map", sel: -1, fr: 75, page: 0, d: {}, a: {}, fields: [] };

    if (!nav.d) nav.d = {};
    if (!nav.a) nav.a = {};
    if (!nav.fields) nav.fields = [];

    return nav;
}
```
