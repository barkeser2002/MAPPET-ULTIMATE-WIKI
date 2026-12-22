# Çalışma B14: Cüzdan: envanterdeki altını say

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](altin-say-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Önce oku:** [envanter okuma](../../rehberler/envanter/envanter-okuma.md) · **Önce yap:** [B13](elindeki-esya.md)

## Görev

Oyuncunun üstündeki altının toplam değerini yazan bir script yaz:

- Külçe 9, altın parçası (nugget) 1, altın bloğu 81 sayılsın.
- Her türden kaç tane olduğu ve toplam yazılsın. Hiç yoksa "Cüzdanın boş" desin.

## İpuçları

- 0 ile 35 arası yuvalar alt çubuk ve ana envanterdir.
- Değerleri bir tabloya koy: anahtar kimlik, değer puan. `TABLO[id]` kimlik tabloda yoksa `undefined` verir.

## Çözüm

```javascript
var DEGER = {
    "minecraft:gold_nugget": 1,
    "minecraft:gold_ingot": 9,
    "minecraft:gold_block": 81
};

function cuzdan(p)
{
    var inv = p.getInventory();
    var sonuc = { toplam: 0, adet: {} };

    for (var i = 0; i < 36; i++)
    {
        var yigin = inv.getStack(i);

        if (!yigin || yigin.isEmpty()) continue;

        var id = String(yigin.getItem().getId());

        if (!DEGER.hasOwnProperty(id)) continue;

        var n = yigin.getCount();

        sonuc.adet[id] = (sonuc.adet[id] || 0) + n;
        sonuc.toplam += n * DEGER[id];
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var cz = cuzdan(p);

    if (cz.toplam === 0) { p.send("§7Cüzdanın boş."); return; }

    for (var id in cz.adet)
    {
        p.send("§8- §f" + id.replace("minecraft:", "") + " §7x" + cz.adet[id]);
    }

    p.send("§6Toplam değer: §f" + cz.toplam);
}
```
