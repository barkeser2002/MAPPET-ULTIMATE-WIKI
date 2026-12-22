# athenaarena2.js — jget() (satır 181)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function jget(key)
{
    var raw = mappet.get(key);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}
```
