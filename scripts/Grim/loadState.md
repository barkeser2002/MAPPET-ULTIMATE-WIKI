# Grim.js — loadState() (satır 36)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadState() {
    var raw = mappet.get(STATE_KEY);
    if (!raw) return defaultState();

    if (typeof raw === "object") {
        if (!raw.overrides) raw.overrides = {};
        if (!raw.hidden) raw.hidden = {};
        return raw;
    }

    try {
        var s = JSON.parse(String(raw));
        if (!s.overrides) s.overrides = {};
        if (!s.hidden) s.hidden = {};
        return s;
    } catch (e) {
        return defaultState();
    }
}
```
