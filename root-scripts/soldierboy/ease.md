# soldierboy.js — ease() (satır 83)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function ease(t)
{
    t = clamp(t, 0, 1);

    return t * t * (3 - 2 * t);
}
```
