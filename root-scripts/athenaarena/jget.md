# athenaarena.js — jget() (satır 119)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function jget(st, key, def)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return def;

    try { return JSON.parse(String(raw)); }
    catch (e) { return def; }
}
```
