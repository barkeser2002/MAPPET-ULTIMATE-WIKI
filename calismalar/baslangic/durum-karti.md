# Çalışma B10: Durum kartı: can ve açlık çubuğu

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](durum-karti-2.md)

**Düzey:** başlangıç · **Süre:** 15 dk · **Önce yap:** [B4](bekleme-sureli-sifa.md)

## Görev

Oyuncunun durumunu sohbette üç satırla gösteren bir script yaz:

- Can: on karelik bir çubuk ve sayı. Dolu kareler kırmızı, boşlar koyu gri olsun.
- Açlık: aynı çubuk, altın renginde.
- Seviye: yalnızca sayı.

Can en yüksek değeri 20 olmayan oyuncuda da doğru çizilsin.

## İpuçları

- Çubuğun dolu kısmı `değer / en çok` oranının uzunlukla çarpımıdır.
- Aynı karakteri tekrar etmek için `for` ile yazıya ekle: `s = s + "■"`.
- Can ve açlık aynı çizimi kullanır. İki kez yazma, rengi ve değerleri argüman olarak ver.

## Çözüm

```javascript
var UZUNLUK = 10;

function cubuk(deger, enCok, renk)
{
    var oran = enCok > 0 ? deger / enCok : 0;
    var dolu = Math.round(Math.max(0, Math.min(1, oran)) * UZUNLUK);
    var s = renk;

    for (var i = 0; i < UZUNLUK; i++)
    {
        if (i === dolu) s += "§8";       // buradan sonrası boş kareler
        s += "■";
    }

    return s;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var can = p.getHp(), enCokCan = p.getMaxHp(), aclik = p.getHunger();

    p.send("§7Can     " + cubuk(can, enCokCan, "§c") + " §f" + Math.ceil(can) + "/" + Math.floor(enCokCan));
    p.send("§7Açlık  " + cubuk(aclik, 20, "§6") + " §f" + aclik + "/20");
    p.send("§7Seviye §a" + p.getXpLevel());
}
```
