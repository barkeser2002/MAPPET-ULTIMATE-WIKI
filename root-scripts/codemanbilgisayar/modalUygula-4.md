# codemanbilgisayar.js — modalUygula() (satır 3895)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](modalUygula-3.md)

```javascript
        if (!ok) { bildir(ctx, st, "Gondericinin kutusu dolu, iade edilemedi.", "hata"); return; }
        km.kargo.iade = true; km.kargo.nbt = "";
        kutuYaz(ben, kutu);
        bildir(ctx, st, "Kargo iade edildi.", "iyi");
    } else if (tr === "kategori_ekle") {
        if (!yetkiliMi(p)) return;
        var kr = kategoriEkle(m.ad);
        if (kr.hata) { bildir(ctx, st, kr.hata, "hata"); return; }
        st.hk = kr.ad; st.hsec = ""; st.hsayfa = 0;
        if (st.hyaz) st.hyaz.kat = kr.ad;
        bildir(ctx, st, kr.vardi ? "Bu kategori zaten var." : "Kategori eklendi: " + kr.ad, "iyi");
    } else if (tr === "kategori_sil") {
        if (!yetkiliMi(p)) return;
        if (kategoriSil(m.id)) { if (lk(st.hk) === lk(m.id)) st.hk = "Tumu"; bildir(ctx, st, "Kategori silindi: " + m.id); }
    } else if (tr === "haber_sil") {
        if (!yetkiliMi(p)) return;
        var hb = haberleriAl(), yh = [];
        for (var h = 0; h < hb.length; h++) if (hb[h].id !== m.id) yh.push(hb[h]);
        kaydet("pc_news_global", yh);
        if (st.hsec === m.id) st.hsec = "";
        bildir(ctx, st, "Haber silindi.");
    } else if (tr === "veri_sifirla") {
        var anahtar = ["pc_files_", "pc_mail_", "pc_gallery_", "pc_paint_", "pc_tuval_", "pc_ayar_", "pc_news_okunan_", "pc_paint_undo_", "pc_paint_redo_"];
        for (var a = 0; a < anahtar.length; a++) sil(anahtar[a] + ben);
        hafizaYaz("pcundo_" + ben, { u: [], r: [] });
        var yd = yeniDurum();
        yd.ekran = st.ekran;
        for (var key in yd) if (yd.hasOwnProperty(key)) st[key] = yd[key];
        toast(st, "Tum veriler sifirlandi.", "iyi");
        ctx.yenidenAc = true;
    }
}
```
