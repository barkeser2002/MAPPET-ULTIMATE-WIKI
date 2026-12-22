# zihingucu.js — pcfg() (satır 188)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ayarlar / durum (oyuncu state'inde kalici)
function pcfg(p, k)
{
    var st = p.getStates(), id = "mz." + k;

    return st.has(id) ? st.getNumber(id) : DEF[k];
}
```
