# TP.js — parseHistory() (satır 74)

[← TP.js](index.md) · [← Master](../../wiki.md)

```javascript
function parseHistory(raw) {
    if (!raw || raw.length === 0) return [];
    var parts = ("" + raw).split(",");
    var out = [];
    for (var i = 0; i < parts.length; i++) {
        var s = ("" + parts[i]).trim();
        if (s.length > 0) out.push(s);
    }
    return out;
}
```
