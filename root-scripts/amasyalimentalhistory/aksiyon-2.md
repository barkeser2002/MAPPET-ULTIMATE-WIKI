# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](aksiyon.md) · [sonraki](aksiyon-3.md)

```javascript
        var h = oyuncuBul(c, ad);
        var e2 = bagla(c, p, h, AYAR.bagKurmaMenzil + 2);

        return bas(e2, "Bağlantı kuruldu: " + ad + ". Tarama başladı.");
    }

    if (id === "a_bagla_bak")
    {
        if (bagliMi(p)) return "§cMakineye zaten bir denek bağlı.";

        p.closeUI();
        bilgi(p, "3 saniye içinde makineye bağlayacağın kişiye bak...");
        c.scheduleScript("mhBakSonuc", 60);

        return "KAPAT";
    }

    if (id === "a_kes")
    {
        kes(c, p, "");

        return "§aBağlantı kesildi, denek serbest.";
    }

    if (id === "a_filme")
    {
        st.setString("mh_tab", "film");

        return "";
    }

    // ---------- Film kontrolleri ----------
    if (id.indexOf("a_f_") === 0)
    {
        var idx = Number(st.getNumber("mh_idx")) || 0;

        if (Number(st.getNumber("mh_tamam")) !== 1) return "§cTarama henüz tamamlanmadı.";

        if (id === "a_f_ilk") { st.setNumber("mh_idx", 0); return ""; }
        if (id === "a_f_geri") { st.setNumber("mh_idx", Math.max(0, idx - 1)); return ""; }
        if (id === "a_f_ileri") { st.setNumber("mh_idx", idx + 1); return ""; }
        if (id === "a_f_son") { st.setNumber("mh_idx", 99999); return ""; }

        if (id === "a_f_hiz")
        {
            st.setNumber("mh_hiz", ((Number(st.getNumber("mh_hiz")) || 0) + 1) % HIZLAR.length);

            return "";
        }

        if (id === "a_f_filtre")
        {
            var cur = metin(st.getString("mh_filtre")) || "hepsi";
            var anahtarlar = [];

            for (var q = 0; q < FILTRELER.length; q++) anahtarlar.push(FILTRELER[q][0]);
```
