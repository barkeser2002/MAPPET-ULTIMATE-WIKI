# codemanmorph.js — taslakAl() (satır 124)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function taslakAl(p) {
    var k = ad(p);
    if (!TASLAK[k]) {
        var st = p.getStates();
        var skin = gs(st, "cm_skin") || gs(st, "cm_d_skin");
        var cin = gs(st, "cm_cinsiyet");
        if (!cinsiyetGecerli(cin)) cin = gs(st, "cm_d_cinsiyet");
        if (!cinsiyetGecerli(cin)) cin = "erkek";
        TASLAK[k] = { cinsiyet: cin, skin: skin.substring(0, CONFIG.skinMax), aci: 0, durum: "" };
    }
    return TASLAK[k];
}
```
