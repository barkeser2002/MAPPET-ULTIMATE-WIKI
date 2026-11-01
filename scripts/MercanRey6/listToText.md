# MercanRey6.js — listToText() (satır 98)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function listToText(list, fallback)
{
    var size = listSize(list);

    if (size === 0)
    {
        return fallback;
    }

    var out = [];

    for (var i = 0; i < size; i++)
    {
        out.push(String(listGet(list, i)));
    }

    return out.join(", ");
}
```
