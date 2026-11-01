# Grim.js — hasEnabledOverrides() (satır 552)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function hasEnabledOverrides(s) {
    if (!s || !s.overrides) return false;

    for (var uuid in s.overrides) {
        var o = s.overrides[uuid];
        if (o && o.enabled) return true;
    }

    return false;
}
```
