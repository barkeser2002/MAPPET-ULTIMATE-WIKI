# codemanbilgisayar.js — modalUygula() (satır 3895)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](modalUygula-2.md) · [sonraki](modalUygula-4.md)

```javascript
            arr.push({ id: uid("f"), tur: "cizim", ad: dosyaAdBenzersiz(arr, rid, kes(cad, 90) + ".cizim", null), parent: rid, icerik: "", galeriId: gid, ts: nowMs() });
            dosyalarYaz(p, arr);
        }
        tbKoy(st, "tb_baslik", cad);
        st.gsec = gid;
        bildir(ctx, st, "Galeriye kaydedildi: " + cad, "iyi");
    } else if (tr === "cizim_temizle") {
        var tv = tuvalAl(p);
        undoPush(p, tv.px);
        tv.px = bosPx(CONFIG.tuvalW, CONFIG.tuvalH);
        tuvalYaz(p, tv);
        st.bas = "";
        bildir(ctx, st, "Tuval temizlendi. Geri Al ile donebilirsin.");
    } else if (tr === "posta_bosalt") {
        kutu = benimKutu(p);
        var yeni = [], n = 0;
        for (var k = 0; k < kutu.length; k++) { if (kutu[k].kutu === "cop" && !korunmali(kutu[k])) n++; else yeni.push(kutu[k]); }
        kutuYaz(ben, yeni);
        ONB["pc_mail_" + ben] = yeni;
        st.psec = "";
        bildir(ctx, st, n + " posta kalici silindi.");
    } else if (tr === "posta_kalici") {
        kutu = benimKutu(p);
        var mi = mailIdx(kutu, m.id);
        if (mi >= 0 && !korunmali(kutu[mi])) { kutu.splice(mi, 1); kutuYaz(ben, kutu); }
        st.psec = "";
        bildir(ctx, st, "Posta kalici silindi.");
    } else if (tr === "kargo_iade") {
        kutu = benimKutu(p);
        var km = mailBul(kutu, m.id);
        if (!km || !km.kargo || km.kargo.alindi || km.kargo.iade || !km.kargo.nbt) return;
        var gonderen = rehberAd(km.kimL) || km.kim;
        var ok = sistemPostasi(c, gonderen, pName(p), "Iade: " + km.konu, pName(p) + " gonderdigin kargoyu iade etti.",
            { kargo: { nbt: km.kargo.nbt, ad: km.kargo.ad, adet: km.kargo.adet, alindi: false } });
```
