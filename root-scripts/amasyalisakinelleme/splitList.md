# amasyalisakinelleme.js — splitList() (satır 476)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function splitList(text) {
    var raw = String(text);

    if (raw === "" || raw === "null" || raw === "undefined") {
        return [];
    }

    var parts = raw.split(",");
    var out = [];

    for (var i = 0; i < parts.length; i++) {
        if (parts[i]) {
            out.push(parts[i]);
        }
    }
    return out;
}
```
