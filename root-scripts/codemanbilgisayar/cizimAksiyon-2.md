# codemanbilgisayar.js — cizimAksiyon() (satır 3653)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizimAksiyon.md) · [sonraki](cizimAksiyon-3.md)

```javascript
    if (tur === "cizim_geri" || tur === "cizim_ileri") {
        var u = undoAl(p);
        var kaynak = tur === "cizim_geri" ? u.u : u.r, hedef = tur === "cizim_geri" ? u.r : u.u;
        if (!kaynak.length) { bildir(ctx, st, tur === "cizim_geri" ? "Geri alinacak adim yok." : "Ileri alinacak adim yok."); return; }
        tv = tuvalAl(p);
        hedef.push(tv.px);
        tv.px = kaynak.pop();
        undoYaz(p, u); tuvalYaz(p, tv);
        kat(ctx, "tuval");
        return;
    }
    if (tur === "cizim_temizle") { modalAc(st, "cizim_temizle", "", ""); kat(ctx, "ovl"); return; }
    if (tur === "cizim_kaydet") {
        if (!pxDolu(tuvalAl(p).px)) { bildir(ctx, st, "Tuval bos. Once bir seyler ciz.", "hata"); return; }
        modalAc(st, "cizim_kaydet", "", trim(st.baslik) || ("Cizim " + (galeriAl(p).length + 1)));
        kat(ctx, "ovl");
        return;
    }
    // galeri
    var gal = galeriAl(p);
    st.app = tur.indexOf("galeri") === 0 && tur !== "galeri_duzenle" ? "galeri" : st.app;
    kat(ctx, "app");
    if (tur === "galeri_sec") { st.gsec = arg; return; }
    if (tur === "galeri_kapat") { st.gsec = ""; return; }
    if (tur === "galeri_sayfa") { st.gsayfa = sayfaYon(st.gsayfa, arg); return; }
    if (tur === "galeri_duzenle") {
        var gi = galeriBul(gal, arg);
        if (!gi) return;
        tv = tuvalAl(p);
        undoPush(p, tv.px);
        tv.px = gi.px; tuvalYaz(p, tv);
        tbKoy(st, "tb_baslik", gi.ad);
        appAc(p, st, "cizim");
        kat(ctx, "ust");
        bildir(ctx, st, "Tuvale yuklendi: " + gi.ad);
        return;
    }
    if (tur === "galeri_postala") {
        var g2 = galeriBul(gal, arg);
        if (!g2) return;
        appAc(p, st, "posta");
        yazAc(st, { konu: g2.ad }, "yeni");
```
