# KaranlikPortalPolat.js — oyuncuKomutu() (satır 782)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sohbet:  portal! oyuncu isim   (isim yoksa çevrimiçi oyuncuları listeler)
function oyuncuKomutu(c, p, istenen)
{
    if (!oyuncuTpIzinli(c, p))
    {
        p.send("§c[Portal] Oyuncuya ışınlanma yetkin yok.");

        return;
    }

    var ben = String(p.getName());

    if (istenen === "")
    {
        var adlar = cevrimiciIsimler(c, ben);

        p.send("§6[Portal] Kullanım: §fportal! oyuncu isim");
        p.send("§6[Portal] Çevrimiçi: §f" + (adlar.length > 0 ? adlar.join(", ") : "(senden başka kimse yok)"));

        return;
    }

    var sonuc = oyuncuBulIsim(c, istenen);

    if (sonuc === null)
    {
        p.send("§c[Portal] '" + istenen + "' adında çevrimiçi oyuncu yok.");

        return;
    }

    if (sonuc.belirsiz)
    {
        p.send("§e[Portal] '" + istenen + "' birden fazla oyuncuya uyuyor: §f" + sonuc.belirsiz.join(", "));

        return;
    }

    if (sonuc.ad === ben)
    {
        p.send("§c[Portal] Kendine ışınlanamazsın.");

        return;
    }

    portalOyuncuAc(c, p, sonuc.ad);
}
```
