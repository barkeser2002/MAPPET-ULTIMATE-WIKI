# amasyalienerjiisini.js — mixc() (satır 1168)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function mixc(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}
```
