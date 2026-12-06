# codemanskilltree.js — dugumCizD() (satır 1298)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugumCizD(g, n, P, v) {
    var col = dugumRenk(n), acik = !!v.acik[n.id], hazir = !acik && gerekTamam(n, v);
    var yeter = hazir && v.puan >= n.mal, s = P.s;
    if (s < 12) {
        var d = s + 4;
        if (acik) resimM(g, "ui/parilti", P.x, P.y, d * 2.4, renkA(col, 0xa0, 1));
        else if (yeter) resimM(g, "ui/parilti", P.x, P.y, d * 2, renkA(TEMA.altin, 0x80, 1));
        if (!acik && !yeter) resimM(g, "ui/elmas", P.x, P.y, d + 2, renkA(col, hazir ? 0xd0 : 0x90, hazir ? 0.7 : 0.45));
        resimM(g, "ui/elmas", P.x, P.y, d, acik ? renkA(col, 255, 1)
            : (yeter ? renkA(TEMA.altin, 255, 0.85) : (hazir ? renkA(col, 255, 0.42) : 0xff2a1d20)));
        return;
    }
    var Dg = R(s * 1.45), cer = "dugum_cerceve", ic = "dugum_ic";
    if (n.tur === "ult") cer = "dugum_ust";
    else if (n.tur === "apex") { cer = "dugum_zirve"; ic = "dugum_zirve_ic"; }
    else if (n.tur === "root") { cer = "dugum_kok"; ic = "dugum_kok_ic"; }
    if (acik) resimM(g, "ui/parilti", P.x, P.y, Dg * 1.5, renkA(col, 0x88, 1));
    else if (yeter) resimM(g, "ui/parilti", P.x, P.y, Dg * 1.4, renkA(TEMA.altin, 0x66, 1));
    resimM(g, "ui/" + ic, P.x, P.y, Dg, acik ? BEYAZ : 0xffb0a0a0);
    var is = R(s * 0.6);
    resimM(g, "ikon/" + n.gl, P.x, P.y, is, acik ? renkA(col, 255, 1)
        : (hazir ? renkA(col, 255, 0.62) : renkA(col, 255, 0.3)));
    resimM(g, "ui/" + cer, P.x, P.y, Dg, acik ? renkA(col, 255, 1)
        : (yeter ? renkA(TEMA.altin, 255, 0.9) : (hazir ? renkA(col, 255, 0.6) : renkA(col, 255, 0.4))));
    if (!acik && !hazir && s >= 18) {
        var ks = s >= 26 ? 9 : 7, kx = P.x - R(s * 0.32) - ks, ky = P.y + R(s * 0.3);
        resimM(g, "ui/elmas", kx + ks / 2, ky + ks / 2, ks + 5, 0xff120a0b);
        resim(g, "ui/kilit", kx, ky, ks, ks, 0xff9a8486);
    }
}
```
