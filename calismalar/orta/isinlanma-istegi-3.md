# Çalışma O14: Işınlanma isteği (tpa)

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](isinlanma-istegi-2.md)

```javascript
function isinla(c, ad, hedefAd, x, y, z)
{
    var gelen = c.getServer().getPlayer(ad);
    var hedef = c.getServer().getPlayer(hedefAd);

    if (!gelen) return;
    if (!hedef) { gelen.send("§c" + hedefAd + " çıktı, ışınlanma iptal."); return; }

    var s = gelen.getPosition(), dx = s.x - x, dy = s.y - y, dz = s.z - z;

    if (dx * dx + dy * dy + dz * dz > 0.25) { gelen.send("§cKıpırdadın, iptal."); return; }
    if (gelen.getDimension() !== hedef.getDimension()) { gelen.send("§cFarklı boyuttasınız."); return; }

    var h = hedef.getPosition();

    gelen.setPosition(h.x, h.y, h.z);
    gelen.setFallDistance(0);
}
```

## Neden böyle

- İstek kabul edilmeden önce siliniyor. Sona bıraksaydık aynı istek iki kez kabul edilebilirdi.
- Yeni istek eskisinin üstüne yazar; alıcıda her zaman en son istek durur. Bu bir karar, unutulmuş bir durum değil: alıcı kimi kabul ettiğini mesajdan görür.
- `isinla` oyuncuları adıyla yeniden bulur. Üç saniye önceki nesneyi saklamak, çıkıp giren oyuncuda ölü bir nesneye konum yazardı ([hata avı H9](../hata-avi/bayat-oyuncu.md)).
- Kıpırdama uzaklığın **karesiyle** ölçülüyor: yarım blok için `0.5 * 0.5 = 0.25`. Karekök almaya gerek yok.
- Işınlanan kişi kabul anındaki değil ışınlanma anındaki yere gider.

## Kendini sına

1. "!git" komutuna 60 saniye bekleme süresi ekle. Süre istek yollayınca mı, ışınlanınca mı başlamalı?
2. Kabul mesajı isteyenin adını yazmıyor. Alıcı tam `!kabul` yazarken başka biri istek yollarsa yanlış kişiyi kabul eder. `!kabul <ad>` ile çöz.
3. Işınlanma iptal olmasın, geri sayım göstersin ve hasar alınca iptal olsun ([O7](hasar-kalkani.md) hasar tetikleyicisi).
