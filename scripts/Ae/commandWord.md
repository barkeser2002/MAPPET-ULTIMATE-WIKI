# Ae.js — commandWord() (satır 196)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandWord(raw)
{
    var s = commandKey(raw);
    var parts = s.split(/\s+/);
    if (parts.length === 0) return "";

    return trim(parts[0]).replace(/[!?.]+$/g, "");
}
```
