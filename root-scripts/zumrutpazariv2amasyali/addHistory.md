# zumrutpazariv2amasyali.js — addHistory() (satır 337)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- gecmis ve istatistik
function addHistory(st, uid, entry)
{
    var arr = getJSON(st, "market.h." + uid, []);

    arr.unshift(entry);

    if (arr.length > CFG.maxHistory) arr = arr.slice(0, CFG.maxHistory);

    setJSON(st, "market.h." + uid, arr);
}
```
