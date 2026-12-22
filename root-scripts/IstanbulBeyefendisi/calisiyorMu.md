# IstanbulBeyefendisi.js — calisiyorMu() (satır 1428)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function calisiyorMu(p)
{
    var st = p.getStates();

    return st.getNumber(K_AKTIF) === 1 && (Date.now() - st.getNumber(K_NABIZ)) < 3000;
}
```
