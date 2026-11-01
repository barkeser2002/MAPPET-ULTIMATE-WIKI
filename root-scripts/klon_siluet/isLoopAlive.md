# klon_siluet.js — isLoopAlive() (satır 809)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function isLoopAlive(st)
{
    var last = st.getNumber(ST_ALIVE);
    if (!last) return false;

    return (nowMs() - last) < 3000;
}
```
