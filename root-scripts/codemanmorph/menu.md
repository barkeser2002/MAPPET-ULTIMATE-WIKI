# codemanmorph.js — menu() (satır 369)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function menu(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    karakterMenuAc(c, p, !oyuncudaMorphVarMi(p));
}
```
