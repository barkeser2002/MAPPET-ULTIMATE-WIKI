# TelsizByPolat.js — grupKur() (satır 910)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupKur(c, p, ctx)
{
    var benim = p.getName();
    var taslak = csvOku(c, "wp_taslak_" + benim);

    if (taslak.length === 0)
    {
        ctx.get("hata").label("Önce en az bir numara ekle (Onayla).");
        return;
    }

    if (gruplarim(c, benim).length >= MAKS_GRUP_SAYISI)
    {
        ctx.get("hata").label("En fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilirsin.");
        return;
    }

    var g = sunucuDurum(c);
    var gid = Math.floor(g.getNumber("wp_grup_sayac")) + 1;

    g.setNumber("wp_grup_sayac", gid);
    g.setString("wp_grup_" + gid + "_sahip", benim);

    gruba_ekle(c, gid, benim);

    for (var i = 0; i < taslak.length; i++)
    {
        gruba_ekle(c, gid, taslak[i]);

        var uye = c.getServer().getPlayer(taslak[i]);

        if (uye)
        {
            uye.send("§a[Grup] " + etiket(c, benim) + " seni bir gruba ekledi: " + grupAdi(c, taslak[i], gid) + " (ana ekranda sağüstteki Grup Gir)");
        }
    }

    sunucuDurum(c).reset("wp_taslak_" + benim);
    p.send("§a[Grup] Grup oluşturuldu: " + grupAdi(c, benim, gid));
    grupSohbetAc(c, p, String(gid));
}
```
