# teknolojiamasyali.js — spend() (satır 221)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function spend(st, n)
{
    if (!st.opts.energy) return true;
    if (st.energy < n) return false;

    st.energy -= n;

    return true;
}
```
