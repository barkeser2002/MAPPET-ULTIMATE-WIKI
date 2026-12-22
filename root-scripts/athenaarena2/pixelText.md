# athenaarena2.js — pixelText() (satır 323)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// altin degradeli, golgeli piksel yazi (y = ust aksan satirinin ustu)
function pixelText(g, str, x, y, sc, top, bottom, shadow)
{
    glyphRuns(str, x, y, sc, function (rx, ry, rw, rh, row) { R(g, rx + sc, ry + sc, rw, rh, shadow); });
    glyphRuns(str, x, y, sc, function (rx, ry, rw, rh, row) { R(g, rx, ry, rw, rh, C(0xff, mix(top, bottom, Math.max(0, row - 2) / 7))); });
}
```
