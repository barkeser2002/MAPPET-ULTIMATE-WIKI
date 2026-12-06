# codemanbilgisayar.js — cizDosyaDetay() (satır 2459)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizDosyaDetay.md)

```javascript
        } else A.t("Cizim verisi yok.", x + w / 2, cy + 20, t.soluk, 0.5);
        araclar = [["galeri_duzenle:" + f.galeriId, "Duzenle", "edit", "ana"], ["dosya_postala:" + f.id, "Postala", "upload", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    } else {
        var taslakVar = st.dtaslak && st.dtaslak.id === f.id && st.dtaslak.icerik !== f.icerik;
        var eh = h - (cy - y) - 26;
        A.alan(x + 4, cy, w - 8, eh, t);
        A.tb("tb_dosya", x + 6, cy + 2, w - 12, eh - 4);
        if (taslakVar) A.t("* kaydedilmedi", x + w - 6, y + 4, t.uyari, 1);
        araclar = [["dosya_kaydet", "Kaydet", "save", "ana"], ["dosya_postala:" + f.id, "Postala", "upload", ""], ["dosya_ad:" + f.id, "Ad", "edit", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    }
    aracCubugu(A, x + 4, y + h - 20, w - 8, 17, araclar, t);
}
```
