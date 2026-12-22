# spawn.js — ease() (satır 68)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function ease(t)
{
    t = clamp(t, 0, 1);

    return t * t * (3 - 2 * t);
}
```
