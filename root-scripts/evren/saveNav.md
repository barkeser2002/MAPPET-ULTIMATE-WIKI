# evren.js — saveNav() (satır 1208)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveNav(p, nav)
{
    mappet.set("ev.nav." + nk(p.getName()), JSON.stringify(nav));
}
```
