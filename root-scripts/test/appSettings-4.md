# test.js — appSettings() (satır 2682)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](appSettings-3.md)

```javascript
        G.btn(cx + 14, cy + 268, 150, 24, "veri_reset", t.kotu, "Verileri Sifirla", t.yazi, t.cizgi);
        G.btn(cx + 174, cy + 268, 120, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    } else if (st.ayarTab === "Hakkinda") {
        G.text("EZOIC OS", cx + 14, cy + 40, t.vurgu2, 0, 0);
        G.text("Surum " + CONFIG.surum, cx + 14, cy + 56, t.yazi, 0, 0);
        G.text("Mappet 1.12.2  |  Nashorn", cx + 14, cy + 70, t.soluk, 0, 0);
        G.rect(cx + 14, cy + 86, cw - 28, 1, t.cizgi);
        G.text("OZELLIKLER", cx + 14, cy + 98, t.soluk, 0, 0);

        var ozellikler = [
            "Posta: mail gonderme, okuma, yildizlama ve cop kutusu.",
            "Dosyalar: klasor, TXT ve belge olusturma ve duzenleme.",
            "Cizim: 24x16 piksel tuval, firca, doldurma ve cizgi.",
            "Galeri: cizimleri kaydetme, onizleme ve duzenleme.",
            "Haberler: sunucu olaylarini kategoriye gore takip etme.",
            "Ayarlar: 4 tema, 4 duvar kagidi ve kisisel tercihler."
        ];
        for (var z = 0; z < ozellikler.length; z++) {
            G.rect(cx + 16, cy + 118 + z * 20 + 3, 4, 4, t.vurgu2);
            G.text(kisalt(ozellikler[z], 66), cx + 26, cy + 116 + z * 20, t.yazi, 0, 0);
        }

        G.rect(cx + 14, cy + 252, cw - 28, 1, t.cizgi);
        G.text("EzoicOS, RP sunuculari icin hazirlanmis bir Mappet arayuzudur.", cx + 14, cy + 264, t.soluk, 0, 0);
        G.btn(cx + 14, cy + 284, 130, 24, "app:about", t.vurgu, "Bu Bilgisayar", t.yazi, t.vurgu2);
        G.btn(cx + 150, cy + 284, 110, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    }
}
```
