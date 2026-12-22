# zumrutpazariv2amasyali.js — cmpFor() (satır 431)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function cmpFor(mode)
{
    if (mode === "cheap") return function (a, b) { return a.p - b.p; };
    if (mode === "exp") return function (a, b) { return b.p - a.p; };
    if (mode === "unit") return function (a, b) { return (a.p / a.q) - (b.p / b.q); };

    return function (a, b) { return b.id - a.id; };
}
```
