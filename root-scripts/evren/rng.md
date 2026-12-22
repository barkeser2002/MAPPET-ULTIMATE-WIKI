# evren.js — rng() (satır 183)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function rng(seed)
{
    var s = seed >>> 0;

    return function ()
    {
        s = (s * 1664525 + 1013904223) >>> 0;

        return s / 4294967296;
    };
}
```
