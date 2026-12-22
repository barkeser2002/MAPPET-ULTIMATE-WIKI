# athenarpmerkezi2.js — getTicket() (satır 428)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getTicket(st, id)
{
    var raw = st.getString("athena.t." + id);

    if (raw === null || raw === undefined || String(raw).length === 0) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}
```
