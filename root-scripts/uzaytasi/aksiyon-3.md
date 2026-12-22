# uzaytasi.js — aksiyon() (satır 2241)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](aksiyon-2.md) · [sonraki](aksiyon-4.md)

```javascript
        var sec = ilkKelime(ayarMetin(p, "uzs_q_pakt"));
        var hedef = l[0];

        for (var j = 0; j < l.length; j++) if (("#" + l[j].id) === sec) hedef = l[j];

        portalKapat(c, hedef.id);
        ayarMetinYaz(p, "uzs_q_pakt", "");

        return basari("Portal #" + hedef.id + " kapatıldı.");
    }

    // ---------- Konumlar ----------
    if (id === "a_k_kaydet")
    {
        var ad = temiz(v("f_kad"), 20);
        var e = konumKaydet(p, ad);

        if (e === "") ayarMetinYaz(p, "uzd_f_kad", "");

        return e === "" ? basari("'" + ad + "' konumu kaydedildi.") : hata(e);
    }

    if (id === "a_k_git" || id === "a_k_sil")
    {
        var ks = konumlar(p);

        if (ks.length === 0) return hata("Kayıtlı konum yok.");

        var ksec = ilkKelime(ayarMetin(p, "uzs_q_konum"));
        var kayit = ks[0];

        for (var m = 0; m < ks.length; m++) if (("#" + ks[m].id) === ksec) kayit = ks[m];

        if (id === "a_k_sil")
        {
            konumSil(p, kayit.id);
            ayarMetinYaz(p, "uzs_q_konum", "");

            return basari("'" + kayit.ad + "' silindi.");
        }

        return sonucIsle(c, p, yetenekKullan(c, p, "konum", kayit.id));
    }

    // ---------- Ayarlar ----------
    if (id === "a_t_sinirsiz") { degistir("uz_sinirsiz", 0); return ""; }
    if (id === "a_t_kapat") { degistir("uz_kapat", 1); return ""; }
    if (id === "a_t_ses") { degistir("uz_ses_kapali", 0); return ""; }
    if (id === "a_t_efekt") { ayarYaz(p, "uz_efekt", (ayarSayi(p, "uz_efekt", 0) + 1) % EFEKT_STILLERI.length); return ""; }
```
