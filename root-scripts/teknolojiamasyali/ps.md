# teknolojiamasyali.js — ps() (satır 165)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ps(ex, sound, x, y, z, vol, pitch)
{
    ex.executeCommand("playsound minecraft:" + sound + " hostile @a[x=" + Math.floor(x) + ",y=" + Math.floor(y) + ",z=" + Math.floor(z)
        + ",r=48] " + x.toFixed(1) + " " + y.toFixed(1) + " " + z.toFixed(1) + " " + vol + " " + pitch);
}
```
