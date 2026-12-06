# codemanbilgisayar.js — hesapAksiyon() (satır 3827)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HESAP MAKINESI
// =====================================================================
function hesapAksiyon(p, st, tur, arg, ctx) {
    var hs = st.hs || (st.hs = { ifade: "", sonuc: "", gecmis: [] });
    kat(ctx, "tuval");
    if (tur === "hesap_gecmis") { var g = hs.gecmis[Number(arg)]; if (g) { hs.ifade = String(g[1]); hs.sonuc = ""; hs.yeni = true; } return; }
    if (arg === "temizle") { hs.gecmis = []; kat(ctx, "app"); return; }
    if (arg === "c") { hs.ifade = ""; hs.sonuc = ""; hs.hata = false; return; }
    if (arg === "geri") { hs.ifade = hs.ifade.substring(0, hs.ifade.length - 1); hs.yeni = false; }
    else if (arg === "=") {
        try {
            var s = hesapla(hs.ifade);
            hs.gecmis.push([hs.ifade, String(s)]);
            while (hs.gecmis.length > 10) hs.gecmis.shift();
            hs.ifade = String(s); hs.sonuc = ""; hs.hata = false; hs.yeni = true;
            kat(ctx, "app");
        } catch (e) { hs.sonuc = String(e); hs.hata = true; }
        return;
    } else {
        var islem = "+-*/%".indexOf(arg) >= 0;
        if (hs.yeni && !islem) hs.ifade = "";
        hs.yeni = false;
        if (arg === "(" ) { var ac = (hs.ifade.match(/\(/g) || []).length, kp = (hs.ifade.match(/\)/g) || []).length; if (ac > kp && /[\d)%]$/.test(hs.ifade)) arg = ")"; }
        if (hs.ifade.length < 40) hs.ifade += arg;
    }
    hs.hata = false;
    try { hs.sonuc = hs.ifade && /[\d)%]$/.test(hs.ifade) && /[+\-*\/%]/.test(hs.ifade.substring(1)) ? String(hesapla(hs.ifade)) : ""; }
    catch (e2) { hs.sonuc = ""; }
}
```
