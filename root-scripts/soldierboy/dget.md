# soldierboy.js — dget() (satır 137)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function dget(c, key, def)
{
    var st = ST(c);

    if (!st.has(key)) return def;

    try { return JSON.parse(String(st.getString(key))); }
    catch (e) { return def; }
}
```
