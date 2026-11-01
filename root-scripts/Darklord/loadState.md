# Darklord.js — loadState() (satır 101)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState(c)
{
    var raw = "";

    try { raw = String(mappet.get(STATE_KEY) || ""); } catch (e1) {}

    if (raw.length === 0)
    {
        try
        {
            var states = c.getServer().getStates();
            raw = String(states.getString(STATE_KEY) || "");
        }
        catch (e2) {}
    }

    if (raw.length > 0)
    {
        try
        {
            var state = JSON.parse(raw);
            return normalizeState(state);
        }
        catch (e3) {}
    }

    return defaultState();
}
```
