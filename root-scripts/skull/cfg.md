# skull.js — cfg() (satır 116)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar (oyuncu state'inde kalici)
function cfg(p, k)
{
    var st = p.getStates(), id = "sk." + k;

    return st.has(id) ? st.getNumber(id) : DEF[k];
}
```
