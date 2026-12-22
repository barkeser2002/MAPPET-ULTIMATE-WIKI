# teknolojiamasyali.js — listLabels() (satır 1404)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function listLabels(items, fn)
{
    var out = [];

    for (var i = 0; i < items.length; i++) out.push(fn(items[i], i));

    return out;
}
```
