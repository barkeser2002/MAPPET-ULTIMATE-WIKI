# MercanMappetSkyChanger.js — clamp() (satır 13)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function clamp(value, min, max)
{
    value = Math.floor(Number(value));

    if (isNaN(value))
    {
        value = min;
    }

    return Math.max(min, Math.min(max, value));
}
```
