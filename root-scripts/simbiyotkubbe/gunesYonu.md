# simbiyotkubbe.js — gunesYonu() (satır 219)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// g\u00fcne\u015fin y\u00f6n vekt\u00f6r\u00fc (do\u011fu = +X, g\u00fcn do\u011farken +X'te, \u00f6\u011flen tepede, bat\u0131da -X)
function gunesYonu(zaman)
{
    var a = gokAcisi(zaman) * 2 * Math.PI;

    return { x: -Math.sin(a), y: Math.cos(a), z: 0 };
}
```
