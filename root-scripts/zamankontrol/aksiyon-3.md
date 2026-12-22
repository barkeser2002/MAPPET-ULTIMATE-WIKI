# zamankontrol.js — aksiyon() (satır 1987)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](aksiyon-2.md) · [sonraki](aksiyon-4.md)

```javascript
        if (kademe === 0)
        {
            hizDurdur(c, p);
            baslikGoster(c, p, p.getWorld(), p.getPosition(), yaricapOku(p), "m_normal");
        }
        else
        {
            hizBaslat(c, p, kademe);
        }

        return bitirIslem(c, p, "Zaman hızı: " + HIZ_KADEMELERI[kademe].ad);
    }

    // ---------- ayarlar ----------
    if (id === "a_yaricap")
    {
        var yar = data.has("t_yaricap") ? Number(data.getInt("t_yaricap")) : yaricapOku(p);

        yar = Math.max(5, Math.min(150, yar));
        ayarYaz(p, "zs_yaricap", yar);

        return basari("Etki yarıçapı " + yar + " blok olarak ayarlandı.");
    }

    if (id === "a_t_kendim") { degistir("zs_kendim", 0); return ""; }
    if (id === "a_t_kapat") { degistir("zs_kapat", 1); return ""; }
    if (id === "a_t_hp") { degistir("zs_g_hp", 1); return ""; }
    if (id === "a_t_carp") { degistir("zs_i_carp", 1); return ""; }
    if (id === "a_t_birim") { ayarYaz(p, "zs_g_mod", ayarSayi(p, "zs_g_mod", 0) === 0 ? 1 : 0); return ""; }
    if (id === "a_t_sure") { ayarYaz(p, "zs_sure", (ayarSayi(p, "zs_sure", 0) + 1) % DURDUR_SURELERI.length); return ""; }
    if (id === "a_t_gerihiz") { ayarYaz(p, "zs_g_hiz", (ayarSayi(p, "zs_g_hiz", 1) + 1) % GERI_HIZLAR.length); return ""; }

    if (id === "a_t_hedef")
    {
        var yeniHedef = ayarSayi(p, "zs_g_hedef", 0) === 0 ? 1 : 0;

        ayarYaz(p, "zs_g_hedef", yeniHedef);
        ayarYaz(p, "zs_i_hedef", yeniHedef);

        return "";
    }

    // ---------- etkilenmeyenler ----------
    if (id === "a_k_ekle")
    {
        var ad = String(v("f_istisna")).replace(/^\s+|\s+$/g, "");
```
