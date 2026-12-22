# zihintasi.js — esyaAdi() (satır 281)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TELEPAT\u0130: zihin okuma
// ---------------------------------------------------------------------
function esyaAdi(s)
{
    try
    {
        if (s === null || s === undefined || s.isEmpty()) return "\u2014";

        var n = String(s.getDisplayName());

        return n === "" ? String(s.getItem().getId()).replace("minecraft:", "") : n;
    }
    catch (err) { return "\u2014"; }
}
```
