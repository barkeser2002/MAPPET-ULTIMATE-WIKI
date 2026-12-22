# İlk adım A11: Bekletme: sonra çalıştır

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bekletme-2.md)

**Süre:** 20 dk · **Önceki:** [A10](esyaya-ve-olaya-baglama.md) · **Sonraki:** [A12](sans-kutusu.md)

## Sunucu beklemez

Sunucu saniyede 20 kez "tur" atar; her tura **tick** denir. Bir tur içinde bütün scriptler, bütün yaratıklar ve bütün oyuncular işlenir. Script "3 saniye bekle" diye oyalanırsa o turda sıra kimseye gelmez ve oyun herkes için donar.

Bu yüzden bekletmek yerine ileriye not bırakılır: "60 tick sonra şunu yap". Script hemen biter, sunucu zamanı gelince işi çağırır.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName());

    p.send("§7Üç saniye sonra bir şey olacak...");

    c.scheduleScript(60, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (!o) return;                       // bu arada çıkmış olabilir

        o.send("§dBÖÖ!");
        o.playStaticSound("minecraft:entity.ghast.scream", 1.0, 1.0);
    });

    p.send("§8(bu satır beklemeden yazılır)");
}
```

- İlk sayı tick'tir: 20 tick bir saniye, 60 tick üç saniye.
- `function (c2) { ... }` adı olmayan bir fonksiyondur; "zamanı gelince bunu yap" diye verilir. O zaman yeni bir olay nesnesi gelir, adını `c2` koyduk.
- `ad` dışarıda tanımlandığı halde içeriden görünür.
- Oyuncuyu adıyla yeniden buluyoruz, çünkü üç saniyede çıkmış ya da çıkıp girmiş olabilir.
