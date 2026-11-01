# Ae.js — removeName() (satır 369)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeName(list, name)
{
    var out = [];
    if (!list) return out;

    for (var i = 0; i < list.length; i++)
    {
        if (list[i] !== name) out.push(list[i]);
    }

    return out;
}
```
