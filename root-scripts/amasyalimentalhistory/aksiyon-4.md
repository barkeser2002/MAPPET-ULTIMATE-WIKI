# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](aksiyon-3.md) · [sonraki](aksiyon-5.md)

```javascript
        if (id === "a_f_git")
        {
            if (data.has("t_sahne")) st.setNumber("mh_idx", Math.max(0, Number(data.getInt("t_sahne")) - 1));

            return "";
        }

        if (id === "a_f_oynat")
        {
            if (Number(st.getNumber("mh_oyna")) === 1) { st.setNumber("mh_oyna", 0); return "§7Oynatma duraklatıldı."; }

            var snap = filmSnapshot(c, p);

            if (snap === null) return "§cFilm hazır değil.";
            if (idx >= snap.kareler.length - 1) st.setNumber("mh_idx", 0);

            st.setNumber("mh_oyna", 1);
            c.scheduleScript("mhOynat", Math.max(10, Math.round(AYAR.oynatSn * HIZLAR[Number(st.getNumber("mh_hiz")) % HIZLAR.length][1] * 20)));

            return "§aOynatılıyor...";
        }

        if (id === "a_f_ozet")
        {
            var sn = filmSnapshot(c, p);

            if (sn === null) return "§cFilm hazır değil.";

            ozetGonder(c, p, sn);

            return "§aÖzet sohbetine yazıldı.";
        }
    }

    if (id === "a_derin")
    {
        if (bagliMi(p)) return "§cBağlantı sürerken derinlik değiştirilemez.";

        st.setNumber("mh_derin", ((derinSecimi(p) + 1) % AYAR.derinlikler.length) + 1);

        return "§7Derinlik: " + AYAR.derinlikler[derinSecimi(p)][0];
    }

    if (id === "a_yansit")
    {
        st.setNumber("mh_yansit", Number(st.getNumber("mh_yansit")) === 1 ? 0 : 1);

        return "§7Çevreye yansıtma " + (Number(st.getNumber("mh_yansit")) === 1 ? "açıldı." : "kapandı.");
    }
```
