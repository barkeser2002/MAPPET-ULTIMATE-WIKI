# teknolojiamasyali.js — devKey() (satır 249)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  CİHAZ TANIMA
// ---------------------------------------------------------------------
function devKey(id)
{
    var t = String(id).toLowerCase();

    if (t.indexOf("piston_head") >= 0 || t.indexOf("piston_extension") >= 0) return null;

    for (var k in DEVICE_NAMES)
    {
        if (t.indexOf(k) >= 0) return k;
    }

    return null;
}
```
