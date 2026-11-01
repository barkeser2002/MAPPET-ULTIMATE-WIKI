# Darklord.js — saveState() (satır 130)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(c, state)
{
    state.updatedAt = nowMs();
    var text = JSON.stringify(normalizeState(state));

    try { mappet.set(STATE_KEY, text); } catch (e1) {}

    try
    {
        c.getServer().getStates().setString(STATE_KEY, text);
    }
    catch (e2) {}
}
```
