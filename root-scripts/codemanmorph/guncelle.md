# codemanmorph.js — guncelle() (satır 253)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function guncelle(uc, t, onizlemeDe) {
    var g = uc.get("cm_dyn");
    if (g) { g.removeAll(); cizDinamik(g, t); }
    butonlariAyarla(uc, t);
    if (onizlemeDe) onizlemeAyarla(uc.get("char_preview"), t);
}
```
