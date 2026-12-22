# İlk adım A12: İlk projen: şans kutusu

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sans-kutusu.md) · [sonraki](sans-kutusu-3.md)

## Parça 3: ana iş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();
    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;

    if (gecen < BEKLEME)
    {
        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");
        return;
    }

    defter.setNumber("kutu_son", Date.now());

    var ad = String(p.getName());

    p.sendActionBar("§7Kutu açılıyor...");
    tik(p);

    c.scheduleScript(15, function (c2)
    {
        var o = c2.getServer().getPlayer(ad);

        if (o) tik(o);
    });

    c.scheduleScript(30, function (c2)
    {
        ac(c2, ad);
    });
}
```

`Date.now()` şu anı milisaniye olarak verir. Son açılış anını deftere yazıp farkına bakıyoruz ([A9](hatirlama.md)). Kayıt yokken `getNumber` 0 verir, fark dev gibi çıkar ve ilk kutu hemen açılır.

## Parça 4: ödülü ver

```javascript
function ac(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var odul = rastgeleOdul();
    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.sendTitle("§6" + odul.ad);
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.2);
    p.send("§7Bu " + kacinci + ". kutun: §f" + odul.adet + " x " + odul.ad);
}
```

Dört parçayı alt alta tek dosyaya koy, `kutu` adıyla kaydet, `/mp script exec @s kutu` ile dene, sonra bir eşyaya bağla ([A10](esyaya-ve-olaya-baglama.md)).
