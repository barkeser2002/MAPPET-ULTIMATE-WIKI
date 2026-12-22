# athenarpmerkezi2.js — readJson() (satır 230)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- kalici veri (states)
function readJson(st, key, fallback)
{
    var raw = st.getString(key);

    if (raw === null || raw === undefined || String(raw).length === 0) return fallback;

    try
    {
        var o = JSON.parse(String(raw));

        return (o === null || o === undefined) ? fallback : o;
    }
    catch (e)
    {
        return fallback;
    }
}
```
