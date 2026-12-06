# codemanbilgisayar.js — haberAksiyon() (satır 3739)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](haberAksiyon-2.md)

```javascript
// =====================================================================
//  HABERLER
// =====================================================================
function haberAksiyon(c, p, st, tur, arg, ctx) {
    st.app = "haber";
    kat(ctx, "app");
    if (tur === "haber_kat") { st.hk = arg; st.hsec = ""; st.hsayfa = 0; st.hyaz = null; return; }
    if (tur === "haber_ac") {
        st.ovl = ""; st.hyaz = null; kat(ctx, "ovl", "ust");
        st.hsec = arg; st.hokuSayfa = 0;
        haberOkundu(p, arg);
        return;
    }
    if (tur === "haber_geri") { st.hsec = ""; return; }
    if (tur === "haber_sayfa") { st.hsayfa = sayfaYon(st.hsayfa, arg); return; }
    if (tur === "haber_okusayfa") { st.hokuSayfa = sayfaYon(st.hokuSayfa, arg); return; }
    if (tur === "haber_tumu") { haberTumu(p); kat(ctx, "ust"); bildir(ctx, st, "Tum haberler okundu.", "iyi"); return; }
    if (!yetkiliMi(p)) return;
    if (tur === "haber_katekle") { modalAc(st, "kategori_ekle", "", ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_katsil") { if (kategoriVarMi(arg)) modalAc(st, "kategori_sil", kategoriVarMi(arg), ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_yaz") { st.hyaz = { baslik: "", detay: "", kat: kategoriVarMi(st.hk) || "" }; tbKoy(st, "tb_hb", ""); tbKoy(st, "tb_hd", ""); return; }
    if (tur === "haber_vazgec") { st.hyaz = null; return; }
    if (tur === "haber_yazkat") { if (st.hyaz) st.hyaz.kat = arg; return; }
    if (tur === "haber_sil") { modalAc(st, "haber_sil", arg, ""); kat(ctx, "ovl"); return; }
    if (tur === "haber_yayinla") {
        var hy = st.hyaz;
        if (!hy || !trim(hy.baslik)) { bildir(ctx, st, "Baslik bos olamaz.", "hata"); return; }
        var id = haberYayinla(c, hy.kat, hy.baslik, hy.detay, pName(p));
```
