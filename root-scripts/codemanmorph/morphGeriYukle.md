# codemanmorph.js — morphGeriYukle() (satır 426)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphGeriYukle(c, p) {
    var kayit = kayitOku(c, p, true), skin = kayit.skin, cin = kayit.cinsiyet;
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    var var_ = oyuncudaMorphVarMi(p);
 
    if (skinURLGecerli(skin)) {
        var giy = !var_;
        if (var_) {
            var n = morphNbt(m);
            var bizim = n.indexOf(CONFIG.morphErkek) >= 0 || n.indexOf(CONFIG.morphKadin) >= 0;
            if (bizim && n.indexOf(temizle(skin)) < 0) giy = true; // skin kaybolmus (Steve)
        }
        if (giy) {
            try { if (p.setMorph(skinMorph(skin, cin))) return; } catch (e2) {}
        } else return;
    }
    if (!var_) karakterMenuAc(c, p, true);
}
```
