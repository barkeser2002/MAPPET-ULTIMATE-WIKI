# KaranlikPortalPolat.js — jsonOku() (satır 121)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function jsonOku(c, anahtar)
{
    try
    {
        var r = String(c.getServer().getStates().getString(anahtar));

        if (r === "" || r === "null" || r === "undefined") return [];

        var a = JSON.parse(r);

        return Array.isArray(a) ? a : [];
    }
    catch (err)
    {
        return [];
    }
}
```
