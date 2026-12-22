# zamantasi.js — spend() (satır 239)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// enerji
function spend(st, n)
{
    if (!st.opts.energy) return true;
    if (st.energy < n) return false;

    st.energy -= n;

    return true;
}
```
