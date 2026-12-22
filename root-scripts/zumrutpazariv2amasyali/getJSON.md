# zumrutpazariv2amasyali.js — getJSON() (satır 173)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- JSON depolama
function getJSON(st, key, def)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}
```
