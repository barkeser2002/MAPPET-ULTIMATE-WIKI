# codemanbilgisayar.js — aksiyonIc() (satır 3249)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](aksiyonIc-2.md)

```javascript
function aksiyonIc(c, p, st, act, ctx) {
    var i = act.indexOf(":");
    var tur = i >= 0 ? act.substring(0, i) : act;
    var arg = i >= 0 ? act.substring(i + 1) : "";
    if (act !== "sagtik") ses(p, "minecraft:ui.button.click", 0.18, 1.6);

    // ---------------- kabuk ----------------
    if (act === "kapat") { kapanis(p, st); try { p.closeUI(); } catch (e) {} return; }
    if (act === "masaustu") { appAc(p, st, "masaustu"); hepsi(ctx); return; }
    if (tur === "app") {
        if (st.app === arg && !st.ovl) appAc(p, st, "masaustu");
        else appAc(p, st, arg);
        hepsi(ctx); return;
    }
    if (tur === "ovl") {
        st.ovl = (st.ovl === arg) ? "" : arg;
        if (arg === "ek") st.eksayfa = 0;
        kat(ctx, "ovl", "ust"); return;
    }
    if (act === "yok") return;
    if (tur === "ekbak_sayfa") { st.ekbakSayfa = sayfaYon(st.ekbakSayfa, arg); kat(ctx, "ovl"); return; }
    if (act === "ovl_kapat") { st.ovl = ""; st.modal = null; kat(ctx, "ovl", "ust"); return; }
    if (act === "sagtik") { st.ovl = "menu"; st.menuX = ctx.px; st.menuY = ctx.py; var ay0 = ayarlarAl(p); if (ay0.ilk) { ay0.ilk = false; ayarYaz(p, ay0); kat(ctx, "app"); } kat(ctx, "ovl"); return; }
    if (tur === "menu") { menuAksiyon(c, p, st, arg, ctx); return; }
    if (tur === "modal_tur") { if (st.modal) st.modal.tur2 = arg; modalTurAd(st); kat(ctx, "ovl"); return; }
    if (act === "modal_iptal") { st.ovl = ""; st.modal = null; kat(ctx, "ovl"); return; }
    if (act === "modal_ok") { modalUygula(c, p, st, ctx); return; }
    if (act === "bildirim_okundu") {
        var kutu = benimKutu(p), n = 0;
        for (var b = 0; b < kutu.length; b++) if (kutu[b].kutu === "gelen" && !kutu[b].okundu) { kutu[b].okundu = true; if (n++ < 20) okunduBildir(kutu[b], lk(pName(p))); }
```
