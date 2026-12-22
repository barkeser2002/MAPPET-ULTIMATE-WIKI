# uzaytasi.js — aksiyon() (satır 2241)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](aksiyon.md) · [sonraki](aksiyon-3.md)

```javascript
    if (id === "a_yet_kaydet")
    {
        ayarYaz(p, "uz_blink_menzil", tOku(data, "t_blink", 5, 120, 40));
        ayarYaz(p, "uz_kuyu_r", tOku(data, "t_kuyu_r", 3, 15, 7));
        ayarYaz(p, "uz_kuyu_sn", tOku(data, "t_kuyu_sn", 3, 30, 8));
        ayarYaz(p, "uz_kuyu_guc", tOku(data, "t_kuyu_g", 1, 10, 5));
        ayarYaz(p, "uz_kafes_r", tOku(data, "t_kafes_r", 3, 20, 8));
        ayarYaz(p, "uz_kafes_sn", tOku(data, "t_kafes_sn", 3, 60, 15));

        return basari("Yetenek ayarları kaydedildi.");
    }

    // ---------- Portallar ----------
    if (id === "a_pa_0") { ayarYaz(p, "uz_p_a", 0); return ""; }
    if (id === "a_pa_1") { ayarYaz(p, "uz_p_a", 1); return ""; }
    if (id === "a_pboyut") { ayarYaz(p, "uz_p_boyut", (portalAyar(p).boyut + 1) % PORTAL_BOYUTLARI.length); return ""; }
    if (id === "a_psure") { ayarYaz(p, "uz_p_sure", (portalAyar(p).sure + 1) % PORTAL_SURELERI.length); return ""; }
    if (id === "a_pyon") { ayarYaz(p, "uz_p_yon", portalAyar(p).yon === 0 ? 1 : 0); return ""; }
    if (id === "a_perisim") { ayarYaz(p, "uz_p_erisim", portalAyar(p).erisim === 0 ? 1 : 0); return ""; }
    if (id === "a_pbek_iptal") { ayarMetinYaz(p, "uz_bekleyen", ""); return basari("Bekleyen nokta iptal edildi."); }

    if (id === "a_pk_kapat" || id === "a_pk_hepsi")
    {
        var sahip = String(p.getName());
        var l = portalListesi(sahip);

        if (l.length === 0) return hata("Açık portalın yok.");

        if (id === "a_pk_hepsi")
        {
            for (var i = 0; i < l.length; i++) portalKapat(c, l[i].id);

            return basari(l.length + " portal kapatıldı.");
        }
```
