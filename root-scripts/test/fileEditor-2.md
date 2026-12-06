# test.js — fileEditor() (satır 1816)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](fileEditor.md)

```javascript
            cerceve(G, ex + 12, ey + 50, 216, 144, renkAlpha(t.cizgi, 0x88));
            G.text(kisalt(gi.ad, 28), ex + 12, ey + 204, t.yazi, 0, 0);
            G.text(gi.tarih + "  " + gi.saat, ex + 12, ey + 218, t.soluk, 0, 0);
        } else {
            G.text("Cizim verisi bulunamadi.", ex + 12, ey + 60, t.soluk, 0, 0);
        }
        G.btn(ex + 12, ey + eh - 28, 100, 20, "galeri_edit:" + f.galeriId, t.vurgu, "Duzenle", t.yazi, t.vurgu2);
        G.btn(ex + 120, ey + eh - 28, 70, 20, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
        return;
    }

    var icerik = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
    G.text("ICERIK", ex + 12, ey + 46, t.soluk, 0, 0);
    G.rect(ex + 8, ey + 58, ew - 16, 170, t.cam);
    G.rect(ex + 8, ey + 58, ew - 16, 1, t.cizgi);

    var kelime = trim(icerik) ? trim(icerik).split(/\s+/).length : 0;
    G.text(String(icerik.length) + " karakter  |  " + String(kelime) + " kelime", ex + 12, ey + 236, t.soluk, 0, 0);
    G.btn(ex + 8, ey + eh - 30, 84, 22, "file_save", t.vurgu, "Kaydet", t.yazi, t.vurgu2);
    G.btn(ex + 98, ey + eh - 30, 74, 22, "file_rename:" + f.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
    G.btn(ex + 178, ey + eh - 30, 66, 22, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
}
```
