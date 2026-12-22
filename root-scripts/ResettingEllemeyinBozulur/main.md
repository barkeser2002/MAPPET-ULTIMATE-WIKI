# ResettingEllemeyinBozulur.js — main() (satır 183)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    // Yetkisiz kisi: sessizce hicbir sey degistirmez (sadece kalici kayit olu kalmissa onu canlandirir)
    if (!yetkiliMi(p))
    {
        try { gerekirseBaslat(c); } catch (e) {}

        return;
    }

    var gs = c.getServer().getStates();

    gs.setString(K_SAHIP, String(p.getName()));

    if (baslat(c, false))
    {
        p.send("§a[Morph Kayıt] Açıldı ve ARTIK KAPATILAMAZ. Tüm oyuncular kaydediliyor" + (SILME_DAKIKA > 0 ? " (her " + SILME_DAKIKA + " dk'da bir otomatik silinir)." : "."));

        // Sadece sana: UUID henüz scripte yazılmadıysa hatırlat (isim taklidine karşı)
        if (String(SAHIP_UUID).trim() === "")
        {
            p.send("§7[Güvenlik] Biri ismini taklit edip scripti açamasın diye bu UUID'yi scriptin başındaki SAHIP_UUID'ye yaz: §f" + String(p.getUniqueId()));
        }
    }
    else
    {
        // Zaten acik: tekrar calistirmak kapatmaz, sadece sana durumu bildirir
        p.send("§e[Morph Kayıt] Zaten açık ve KAPATILAMAZ. Kayıt çalışıyor, tüm oyuncular kaydediliyor.");
    }
}
```
