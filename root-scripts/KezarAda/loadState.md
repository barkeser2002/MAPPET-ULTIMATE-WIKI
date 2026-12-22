# KezarAda.js — loadState() (satır 792)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState()
{
    var raw = null;
    try { raw = mappet.get(STATE_KEY); } catch (e1) {}
    if (!raw) return { active: false, phase: "idle" };

    try
    {
        var s = JSON.parse(String(raw));
        if (!s.phase) s.phase = "idle";
        return s;
    }
    catch (e2) {}

    return { active: false, phase: "idle" };
}
```
