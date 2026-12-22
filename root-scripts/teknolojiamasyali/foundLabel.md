# teknolojiamasyali.js — foundLabel() (satır 372)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function foundLabel(f, i)
{
    if (f.kind === "device") return "[" + (DEVICE_NAMES[f.key] || f.key) + "] " + Math.round(f.d) + "m " + dir8(f.bear);

    return "[Robot] " + f.name.substring(0, 12) + " " + Math.round(f.d) + "m " + dir8(f.bear);
}
```
