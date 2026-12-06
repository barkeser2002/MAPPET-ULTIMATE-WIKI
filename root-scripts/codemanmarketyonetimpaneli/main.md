# codemanmarketyonetimpaneli.js — main() (satır 320)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu panel sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    if (!yetkiliMi(p)) { mesaj(p, "§cBu paneli acma yetkin yok (OP gerekli)."); return; }
    yonetimPaneliAc(c, p);
}
```
