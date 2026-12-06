# codemankasilma.js — guncelle() (satır 186)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function guncelle(uc, p) {
    var g = uc.get("kk_dyn");
    if (!g) return false;
    g.removeAll();
    cizDinamik(g, p);
    butonAyarla(uc.get("kk_al"), p);
    return true;
}
```
