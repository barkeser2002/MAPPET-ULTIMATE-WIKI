# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](aksiyon-2.md) · [sonraki](aksiyon-4.md)

```javascript
            if (metin(st.getString("mh_ara")) !== "") anahtarlar.push("ara");

            var fi = anahtarlar.indexOf(cur);

            st.setString("mh_filtre", anahtarlar[(fi + 1) % anahtarlar.length]);
            st.setNumber("mh_idx", 0);

            return "";
        }

        if (id === "a_f_bul")
        {
            var ara = temiz(v("f_ara"), 30);

            st.setString("mh_ara", ara);
            st.setString("mh_filtre", ara === "" ? "hepsi" : "ara");
            st.setNumber("mh_idx", 0);

            if (ara === "") return "§7Arama kaldırıldı.";

            var sa = filmSnapshot(c, p);

            return sa === null ? "" : "§a'" + ara + "' için " + sa.kareler.length + " sonuç bulundu.";
        }

        if (id === "a_f_sinema")
        {
            var sc = filmSnapshot(c, p);

            if (sc === null || sc.kareler.length === 0) return "§cOynatılacak kare yok.";

            st.setNumber("mh_sin", 1);
            st.setNumber("mh_sin_i", Math.max(0, Math.min(idx, sc.kareler.length - 1)));
            st.setNumber("mh_oyna", 0);
            p.closeUI();
            bilgi(p, "Sinema başlıyor... (eğilirsen durur)");
            c.scheduleScript("mhSinema", 20);

            return "KAPAT";
        }

        if (id === "a_f_arsiv")
        {
            var sr = filmSnapshot(c, p);

            if (sr === null) return "§cFilm hazır değil.";

            var aid = arsivEkle(c, p, sr);

            denetimEkle(c, self, sr.ad, "Kimlik dosyası arşivlendi (#" + aid + ")");

            return "§aKimlik dosyası arşive kaydedildi (#" + aid + ").";
        }
```
