# spatial_interference.js — siDurdur() (satır 1850)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ACİL DURDURMA: tüm bölgeleri kapatır, döngüyü durdurur, ekranları kapatır
function siDurdur(c)
{
    try
    {
        var veri = veriOku(c);
        var i;

        for (i = 0; i < veri.zonlar.length; i++) veri.zonlar[i].aktif = false;

        veriYaz(c, veri);

        var id = Number(mappet.get(LOOP_KEY));

        mappet.set(LOOP_KEY, String((isNaN(id) ? 0 : id) + 1));
        mappet.set(HB_KEY, "0");

        var l = tumOyuncular(c);
        var ben = c.getSubject();
        var benAd = (ben !== null && ben !== undefined) ? kucuk(ben.getName()) : "";

        for (i = 0; i < l.length; i++)
        {
            var ad = String(l[i].getName());
            var ui = Number(mappet.get("si_ui_" + ad));

            mappet.set("si_uino_" + ad, String((Number(mappet.get("si_uino_" + ad)) || 0) + 1));
            mappet.set("si_in_" + ad, "");
            mappet.set("si_reg_" + ad, "0");

            // Parazit ekranı açıksa kapat (yönetim paneli açık olan kişinin paneline dokunma)
            if (!isNaN(ui) && ui > simdi() && kucuk(ad) !== benAd)
            {
                try { l[i].closeUI(); } catch (e1) {}
            }

            mappet.set("si_ui_" + ad, "0");
        }

        if (ben !== null && ben !== undefined) ben.send(S + "c[Spatial Interference] " + S + "fTüm bölgeler kapatıldı, efektler durduruldu.");
    }
    catch (err)
    {
        hataBildir(c, "siDurdur", err);
    }
}
```
