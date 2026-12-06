# Hata avı H7: Diziye benzeyen liste

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](java-listesi.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);
    var sayi = 0;

    for (var i = 0; i < yakin.size(); i++)
    {
        var e = yakin.get(i);

        if (!e.isPlayer() || e.isSame(p)) continue;

        e.applyPotion(mappet.getPotion("slowness"), 100, 1, false);
        sayi += 1;
    }

    p.send(sayi > 0 ? "§a" + sayi + " oyuncu yavaşlatıldı." : "§7Yakında kimse yok.");
}
```

## Ders

- API'den gelen liste için `size()` ve `get(i)` yaz; kendi kurduğun dizi (`[]`) için `length` ve `[i]`. Listede `length` de çalışır, ama iki yazımı ayrı tutarsan elindekinin hangisi olduğunu koda bakınca görürsün.
- Dizi yöntemlerine ihtiyacın varsa önce diziye çevir: bir `for` ile gez ve `push` et. Çevirdikten sonra `filter`, `sort`, `slice` kullanılabilir.
- Tersi de bir tuzaktır: `stringList` gibi liste bekleyen yöntemlere JavaScript dizisi verilebilir, dönüşüm kendiliğinden yapılır.
- Çözümün adım adım hali: [B8](../baslangic/yakindakileri-say.md).
