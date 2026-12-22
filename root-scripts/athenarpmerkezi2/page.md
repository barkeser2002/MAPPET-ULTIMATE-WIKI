# athenarpmerkezi2.js — page() (satır 1134)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function page(list, v)
{
    var pages = Math.max(1, Math.ceil(list.length / CFG.perPage));

    v.page = clamp(v.page, 0, pages - 1);

    return { from: v.page * CFG.perPage, to: Math.min(list.length, v.page * CFG.perPage + CFG.perPage), pages: pages };
}
```
