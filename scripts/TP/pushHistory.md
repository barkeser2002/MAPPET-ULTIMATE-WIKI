# TP.js — pushHistory() (satır 85)

[← TP.js](index.md) · [← Master](../../wiki.md)

```javascript
function pushHistory(states, name) {
    var hist = parseHistory(states.getString(HISTORY_KEY));
    // dedupe
    var filtered = [name];
    for (var i = 0; i < hist.length; i++) {
        if (hist[i].toLowerCase() !== name.toLowerCase()) filtered.push(hist[i]);
        if (filtered.length >= MAX_HISTORY) break;
    }
    states.setString(HISTORY_KEY, filtered.join(","));
}
```
