# doom.js — tetikNbt() (satır 2170)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function tetikNbt(fn, veri)
{
    var ic = veri ? ",CustomData:" + snbtYazi(veri) : "";

    return '{Blocks:[{Type:"script",Script:' + snbtYazi(CFG.scriptAdi || "doom") + ",Function:" + snbtYazi(fn) + ic + ",Frequency:1}]}";
}
```
