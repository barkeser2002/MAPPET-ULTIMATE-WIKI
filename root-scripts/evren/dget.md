# evren.js — dget() (satır 344)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function dget(c, key, def)
{
    var st = ST(c);

    return st.has(key) ? jparse(st.getString(key), def) : def;
}
```
