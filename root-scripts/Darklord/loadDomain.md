# Darklord.js — loadDomain() (satır 2176)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadDomain(c)
{
    var raw = "";
    try { raw = String(mappet.get(DOMAIN_STATE_KEY) || ""); } catch (e1) {}
    if (raw.length === 0)
    {
        try { raw = String(c.getServer().getStates().getString(DOMAIN_STATE_KEY) || ""); } catch (e2) {}
    }

    if (raw.length === 0) return null;
    try { return JSON.parse(raw); } catch (e3) {}
    return null;
}
```
