# zamankontrol.js — aksiyon() (satır 1987)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](aksiyon-2.md)

```javascript
function aksiyon(c, p, id, data)
{
    function v(k) { return data.has(k) ? String(data.getString(k)) : ayarMetin(p, "zsd_" + k); }
    function degistir(k, varsayilan) { ayarYaz(p, k, ayarSayi(p, k, varsayilan) === 1 ? 0 : 1); }

    // ---------- ekran geçişleri ----------
    if (id === "a_git_ayar") { ayarMetinYaz(p, "zs_tab", "ayar"); return ""; }
    if (id === "a_git_ana") { ayarMetinYaz(p, "zs_tab", "ana"); return ""; }

    // ---------- ana ekran ----------
    if (id === "a_durdur")
    {
        var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];
        var n = zamaniDurdur(c, p, sure[1]);

        return bitirIslem(c, p, "Zaman durduruldu (" + n + " varlık, " + sure[0] + ")");
    }

    if (id === "a_ac")
    {
        if (!donduMu() && depo().get("dondu").size() === 0) return hata("Zaman zaten akıyor.");

        var n2 = zamaniAc(c, p, false);

        return bitirIslem(c, p, "Zaman açıldı (" + n2 + " varlık)");
    }

    if (id === "a_kayit")
    {
        if (kayitAktifMi())
        {
            kayitDurdur();
            logEkle(p, "Zamangaç durduruldu (kayıtlar silindi)");

            return basari("Zamangaç durduruldu; geçmiş kayıtları silindi.");
        }

        kayitBaslat(c, p);
        logEkle(p, "Zamangaç başlatıldı");

        return basari("Zamangaç başladı. Yakındakilerin hareketi kaydediliyor.");
    }

    if (id === "a_geri_sar")
    {
        var g = geriAyarlari(p);

        if (depo().get("geri").size() > 0)
        {
            var iptal = geriIptal(c);

            return basari(iptal + " kişinin sarması durduruldu.");
        }
```
