# Rehber: Oyuncuya mesaj gönderme

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Oyuncuya yazı göstermenin üç yeri vardır:

```javascript
p.send("§a[Menü] §fİşlem tamam.");          // sohbet
p.sendActionBar("§eBekleme: 3 sn");           // envanter çubuğunun üstü

p.sendTitleDurations(10, 40, 10);             // belirme, kalış, sönme (tick)
p.sendSubtitle("§7Kalan süre: 02:00");
p.sendTitle("§4§lHapistesin");
```

- Renk ve biçim `§` kodlarıyla verilir (`§a` yeşil, `§c` kırmızı, `§l` kalın, `§r` sıfırla).
- Alt başlığı başlıktan önce gönder; başlık paketi ikisini birlikte gösterir.
- Başlığı ekrandan silmek için kısa süreyle boşluk gönder: `p.sendTitleDurations(0, 1, 0); p.sendTitle(" ");` ([`codemandeath.js`](../../root-scripts/codemandeath/index.md)).
- `c.send("...")` sunucudaki herkese gönderir.

Belirli bir noktanın yakınındakilere duyuru:

```javascript
function yakinlara(c, x, y, z, yaricap, metin)
{
    var liste = c.getWorld().getEntities(x, y, z, yaricap);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isPlayer()) e.send(metin);
    }
}
```

Mesafe ve yön bilgisi eklemek istersen `SuperDuyma.js` içindeki `yonAdi(dx, dz)` fonksiyonu sekiz ana yönden birini verir, bkz. [yön hesaplama](../hedefleme/yon-hesaplama.md).

Tıklanabilir ya da JSON biçimli mesaj için `tellraw` komutu kullanılır, bkz. [komut çalıştırma](../sohbet-ve-komut/komut-calistirma.md). Başlık ve aksiyon çubuğunu komutla gönderme yolu [komutla mesaj](../../teknikler/komutla-mesaj.md) sayfasında.

Kaynak scriptler: [`codemandeath.js`](../../root-scripts/codemandeath/index.md), `denemeke.js`, `sandikbypolat.js`, `SuperDuyma.js`
