# codemanbilgisayar.js — mayinAksiyon() (satır 3858)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  MAYIN TARLASI
// =====================================================================
function mayinAksiyon(p, st, tur, arg, ctx) {
    var my = st.my;
    if (tur === "mayin_yeni") { st.my = mayinYeni(arg); kat(ctx, "app"); return; }
    if (tur === "mayin_bayrak") { my.bayrakMod = !my.bayrakMod; kat(ctx, "app"); return; }
    if (tur !== "mayin_hucre" || !st.geo) return;
    if (my.durum === "kazandi" || my.durum === "kaybetti") return;
    var x = Math.floor((ctx.px - st.geo[0]) / st.geo[2]), y = Math.floor((ctx.py - st.geo[1]) / st.geo[2]);
    if (x < 0 || y < 0 || x >= my.w || y >= my.h) return;
    var i = y * my.w + x;
    kat(ctx, "tuval");
    if (ctx.btn === 1 || my.bayrakMod) {
        if (my.acik.charAt(i) !== "1") my.bay = strSet(my.bay, i, my.bay.charAt(i) === "1" ? "0" : "1");
        return;
    }
    if (my.bay.charAt(i) === "1" || my.acik.charAt(i) === "1") return;
    if (my.durum === "hazir") { mayinYerlestir(my, x, y); my.durum = "oyun"; my.bas = nowMs(); }
    if (my.may.charAt(i) === "1") {
        my.acik = strSet(my.acik, i, "1");
        my.durum = "kaybetti"; my.bit = nowMs();
        sesZorla(p, "minecraft:entity.generic.explode", 0.3, 1.2);
        return;
    }
    mayinAc(my, x, y);
    if (mayinKazandiMi(my)) {
        my.durum = "kazandi"; my.bit = nowMs();
        var sn = Math.floor((my.bit - my.bas) / 1000);
        var ay = ayarlarAl(p);
        var rek = ay.mayinRekor[my.sev];
        if (!rek || sn < rek) { ay.mayinRekor[my.sev] = sn; ayarYaz(p, ay); bildir(ctx, st, "Yeni rekor: " + sn + " sn!", "iyi"); }
        kat(ctx, "app");
        sesZorla(p, "minecraft:entity.player.levelup", 0.4, 1.3);
    }
}
```
