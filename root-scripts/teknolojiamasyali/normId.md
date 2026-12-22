# teknolojiamasyali.js — normId() (satır 134)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function normId(id)
{
    var t = String(id);

    return t.indexOf(":") < 0 ? "minecraft:" + t : t;
}
```
