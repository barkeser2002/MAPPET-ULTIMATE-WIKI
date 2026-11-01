# MercanRey2.js — mergeUnique() (satır 269)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function mergeUnique(target, source)
{
    if (source == null)
    {
        return target;
    }

    for (var i = 0; i < source.length; i++)
    {
        pushUnique(target, source[i]);
    }

    return target;
}
```
