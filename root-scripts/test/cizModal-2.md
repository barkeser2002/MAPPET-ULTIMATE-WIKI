# test.js — cizModal() (satır 3043)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizModal.md)

```javascript
        if (st.modal === "veri_reset") tehlikeIkon = "settings";
        ikon(G, tehlikeIkon, x + w / 2 - 16, y + 64, 32, tanim.tehlike ? t.kotu : t.vurgu2);
        G.text("Bu islem geri alinamaz.", x + w / 2, y + 104, tanim.tehlike ? t.kotu : t.soluk, 0.5, 0);
    }

    var hedef = modalHedefAd(p, st);
    if (hedef) {
        G.text(kisalt(hedef, 48), x + 14, y + 142, t.yazi, 0, 0);
    } else if (st.modal === "paint_save" || st.modal === "paint_clear" || st.modal === "paint_new") {
        G.text("Tuval: " + String(CONFIG.tuvalW) + " x " + String(CONFIG.tuvalH) + " piksel", x + 14, y + 142, t.soluk, 0, 0);
    } else if (st.modal === "mail_empty") {
        G.text("Cop kutusu: " + String(mailSay(p, "cop")) + " mail", x + 14, y + 142, t.soluk, 0, 0);
    } else if (st.modal === "veri_reset") {
        G.text("Dosya: " + String(dosyalarAl(p).length) + "  |  Mail: " + String(maillerAl(p).length) + "  |  Cizim: " + String(galeriAl(p).length), x + 14, y + 142, t.soluk, 0, 0);
    }

    G.text("Enter yerine butonlari kullan.", x + 14, y + 166, t.soluk, 0, 0);

    G.btn(x + 120, y + 188, 100, 22, "modal_cancel", t.cam2, "Vazgec", t.yazi, t.cizgi);
    G.btn(x + 230, y + 188, 110, 22, "modal_ok", tanim.tehlike ? t.kotu : t.vurgu, tanim.onay, t.yazi, tanim.tehlike ? t.kotu : t.vurgu2);

    G.hit(x, y, w, h, "overlay_block");
}
```
