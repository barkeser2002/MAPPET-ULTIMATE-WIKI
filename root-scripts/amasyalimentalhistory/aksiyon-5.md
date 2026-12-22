# amasyalimentalhistory.js — aksiyon() (satır 2174)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](aksiyon-4.md) · [sonraki](aksiyon-6.md)

```javascript
    // ---------- Arşiv ----------
    if (id === "a_ars_yaz" || id === "a_ars_sil")
    {
        var al = arsivListe(c);
        var asec = ilkKelime(metin(st.getString("mhs_q_ars")));
        var aid2 = -1;

        for (var ai = 0; ai < al.length; ai++) if (("#" + al[ai].id) === asec) aid2 = al[ai].id;

        if (aid2 < 0 && al.length > 0) aid2 = al[0].id;
        if (aid2 < 0) return "§cArşivde dosya yok.";

        var dosya = arsivOku(c, aid2);

        if (id === "a_ars_sil")
        {
            arsivSil(c, aid2);
            st.setString("mhs_q_ars", "");
            denetimEkle(c, self, dosya !== null ? dosya.hedef : "-", "Arşiv dosyası silindi");

            return "§aDosya silindi.";
        }

        if (dosya === null) return "§cDosya okunamadı.";

        var satirlar = String(dosya.ozet).split("\n");

        p.send("§8§m-----------§r §6ARŞİV: §d" + dosya.hedef + " §8(" + tarih(dosya.t) + ") §8§m-----------");

        for (var si = 0; si < satirlar.length; si++) p.send(satirlar[si]);

        return "§aDosya sohbetine yazıldı.";
    }

    // ---------- Hafıza müdahalesi ----------
    if (id === "a_mgiz")
    {
        st.setNumber("mh_mgiz", ((Number(st.getNumber("mh_mgiz")) || 1) % 3) + 1);

        return "";
    }

    if (id === "a_m_bast" || id === "a_m_sil" || id === "a_m_ekle")
    {
        var had = metin(st.getString("mh_hedef"));

        if (had === "" || Number(st.getNumber("mh_tamam")) !== 1) return "§cMüdahale için tarama tamamlanmış olmalı.";

        var sev = etkinSeviye(c, had, opCap(p));
```
