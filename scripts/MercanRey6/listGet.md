# MercanRey6.js — listGet() (satır 71)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function listGet(list, index)
{
    if (typeof list.length === "number") return list[index];

    return list.get(index);
}
```
