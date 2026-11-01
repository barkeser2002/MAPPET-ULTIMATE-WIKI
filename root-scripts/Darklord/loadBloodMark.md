# Darklord.js — loadBloodMark() (satır 3432)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadBloodMark(c)
{
    var raw = "";
    try { raw = String(mappet.get(BLOOD_MARK_KEY) || ""); } catch (e1) {}
    if (raw.length === 0)
    {
        try { raw = String(c.getServer().getStates().getString(BLOOD_MARK_KEY) || ""); } catch (e2) {}
    }

    if (raw.length === 0) return null;
    try { return JSON.parse(raw); } catch (e3) {}
    return null;
}
```
