# test.js — appSettings() (satır 2682)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](appSettings.md) · [sonraki](appSettings-3.md)

```javascript
        ayarSatir(G, cx + 10, cy + 138, cw - 20, "Haber Seridi", "Masaustunde son dakika seridini goster.", st.ayar.ticker !== false, "ayar_toggle:ticker", t);

        G.rect(cx + 10, cy + 194, cw - 20, 1, t.cizgi);
        G.text("BILGISAYAR", cx + 14, cy + 206, t.soluk, 0, 0);
        G.text("Ad: " + pName(p), cx + 14, cy + 222, t.yazi, 0, 0);
        G.text("Sistem: EzoicOS v" + CONFIG.surum, cx + 14, cy + 236, t.yazi, 0, 0);
        G.text("Motor: Mappet 1.12.2 / Nashorn", cx + 14, cy + 250, t.yazi, 0, 0);
        G.text("Cevrimici oyuncu: " + String(ONLINE_SAYI), cx + 14, cy + 264, t.yazi, 0, 0);
        metinCiz(G, "Tum veriler oyuncuya ozeldir ve sunucu state'inde saklanir. Baska bir oyuncunun dosyalarina erisemezsin.", cx + 14, cy + 290, 70, 3, t.soluk, 10);
    } else if (st.ayarTab === "Gorunum") {
        G.text("TEMA", cx + 14, cy + 36, t.soluk, 0, 0);
        for (var ti = 0; ti < TEMALAR.length; ti++) {
            var tcol = ti % 2;
            var trow = Math.floor(ti / 2);
            temaKarti(G, cx + 10 + tcol * 252, cy + 50 + trow * 90, 240, 82, TEMALAR[ti], st.ayar.tema === ti, "ayar_tema:" + ti, t);
        }

        G.text("DUVAR KAGIDI", cx + 14, cy + 240, t.soluk, 0, 0);
        for (var di = 0; di < DUVARLAR.length; di++) {
            duvarKarti(G, cx + 10 + di * 124, cy + 254, 116, 56, DUVARLAR[di], st.ayar.duvar === di, "ayar_duvar:" + di, t);
        }
    } else if (st.ayarTab === "Hesap") {
        avatar(G, cx + 20, cy + 40, 64, pName(p), t);
        G.text(kisalt(pName(p), 24), cx + 98, cy + 44, t.yazi, 0, 0);
        G.text("RP Hesabi  |  Cevrimici", cx + 98, cy + 60, t.iyi, 0, 0);
        G.text("EzoicBook Pro", cx + 98, cy + 74, t.soluk, 0, 0);

        G.rect(cx + 14, cy + 118, cw - 28, 1, t.cizgi);
```
