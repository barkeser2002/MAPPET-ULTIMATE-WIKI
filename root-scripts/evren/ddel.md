# evren.js — ddel() (satır 353)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function ddel(c, key)
{
    var st = ST(c);

    if (st.has(key)) st.reset(key);
}
```
