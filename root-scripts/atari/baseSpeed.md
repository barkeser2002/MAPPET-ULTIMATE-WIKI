# atari.js — baseSpeed() (satır 121)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function baseSpeed(lv)
{
    return Math.min(5.2, 2.8 + 0.28 * (lv - 1));
}
```
