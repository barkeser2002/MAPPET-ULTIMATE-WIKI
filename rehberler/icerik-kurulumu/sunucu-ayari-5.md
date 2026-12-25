# Rehber: Sunucu ayarını scriptle kur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](sunucu-ayari-4.md)

## Forge olayları

Mappet'in kendi tetiği olmayan bir olayı Forge sınıf adıyla dinleyebilirsin. Bu örnekte dosyanın adı `zipla` olmalıdır:

```javascript
function main(c)
{
    var ayar = c.getServer().getSettings();

    ayar.getForgeTrigger("net.minecraftforge.event.entity.living.LivingEvent.LivingJumpEvent")
        .addScript({key: "zipla", script: "zipla", "function": "ziplayinca"});

    if (!ayar.areForgeTriggersEnabled())
    {
        c.send("Forge tetikleri kapalı: Mappet ayarlarından aç");
    }
}

function ziplayinca(c)
{
    var s = c.getSubject();

    if (s && s.isPlayer()) s.send("Zıpladın!");
}
```

- Forge tetikleri `enable_forge_triggers` ayarı açıkken çalışır. Mappet ayarlarında **Genel** başlığı altında, adı **Forge tetikleyicilerini etkinleştir**. Varsayılanı kapalıdır ve script açamaz. Kapalıyken eklenen adımlar bekler. Ayarın açıklaması dünyayı bozabileceği konusunda uyarır; açmadan önce yedek al.
- Tam sınıf adı gerekir. Sınıf yoksa ya da bir Forge olayı değilse hata alırsın.
- Varlık olaylarında `c.getSubject()` olayın varlığıdır. Bu, yaratık da olabilir; önce `isPlayer()` ile sına. Olayın kendisi `c.getValue("event")` ile alınır.
- Komut olayı kabul edilmez; yerine `player_command` tetiğini kullan.
- Bir Mappet tetiği işini görüyorsa onu kullan. Forge olaylarının bazıları çok sık gelir.

## İlgili sayfalar

- Başvuru: [scriptten event, arayüz ve tetik oluşturma](../../yenilikler/script/icerik-api.md)
- [Event'i scriptle oluştur](event-olusturma.md)
- Tetiklerin gönderdiği değerler: [tetikleyiciler rehberi](../temeller/tetikleyiciler.md)
- Hata alırsan: [hata mesajları](../../sss/hata-mesajlari.md)
