# MercanRey2.js — joinOrNone() (satır 741)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function joinOrNone(list, fallback)
{
    if (list == null || list.length === 0)
    {
        return fallback;
    }

    return list.join(", ");
}
```
