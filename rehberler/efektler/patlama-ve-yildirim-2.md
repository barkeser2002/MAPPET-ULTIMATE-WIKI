# Rehber: Patlama, yıldırım ve hava

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](patlama-ve-yildirim.md)

```javascript
function yildirim(c, x, y, z)
{
    var r = 0;

    try { r = c.executeCommand("summon lightning_bolt " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)); }
    catch (e) { r = 0; }

    if (!(r >= 1))
    {
        try { c.getWorld().spawnEntity("lightning_bolt", x, y, z); } catch (e2) {}
    }
}
```

Gerçek yıldırım ateş çıkarır ve hasar verir. Yalnızca görüntü istiyorsan çakma sesini (`minecraft:entity.lightning.thunder`) ve beyaz parçacık sütununu kullan.

Hava ve saat:

```javascript
world.setRaining(true);
world.setTime(18000);          // gece yarısı; 0 gün doğumu, 6000 öğle, 12000 gün batımı

if (world.isRaining()) { }
var saat = world.getTime();
```

`yagmur.js` yağmuru komutla başlatır: `c.executeCommand("/weather rain")`.

Dikkat edilecekler:

- Patlamayı döngüde çalıştırma; her biri yakındaki tüm blokları ve varlıkları tarar. Dalga hissi için birkaç tick arayla üç dört patlama yeter.
- Blok kıran patlamalar korunan bölgeleri de bozar. Rol sunucusunda varsayılanı `false, false` yap ve arazi hasarını ayrı bir ayara bağla (`thanosay.js` bunu `cf.arazi` ayarıyla yapar).
- Saat ve hava tüm dünyayı etkiler; tek oyuncuya özel karanlık için [iksir etkisi](iksir-etkileri.md) (körlük) kullan.

Kaynak scriptler: `patla.js`, `guctasi.js`, `thanosay.js`, [`potion_rain.js`](../../root-scripts/potion_rain/index.md), `havalinis.js`, `animasyonamasyali.js`, `yagmur.js`
