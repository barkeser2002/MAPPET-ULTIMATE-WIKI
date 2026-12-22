# Örnek: Zamanı geri sarma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](zamani-geri-sar-2.md) · [sonraki](zamani-geri-sar-4.md)

```javascript
function sar(c, ad, liste, can)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || liste.length === 0 || p.getHp() <= 0)
    {
        delete SARIYOR[ad];

        if (p && p.getHp() > 0) bitir(p, can);

        return;
    }

    var k = null;

    for (var i = 0; i < Math.max(1, AYAR.hizli) && liste.length > 0; i++) k = liste.pop();

    var w = p.getWorld(), eski = govde(p);

    p.setPosition(k.x, k.y, k.z);
    p.setRotations(k.pitch, k.yaw, k.yaw);
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);

    cizgi(w, ALTIN, eski, { x: k.x, y: k.y + 0.9, z: k.z }, 0.3);

    if (liste.length % 6 === 0) ses(w, "block.note.hat", k, 0.8, 0.5 + liste.length / 60);

    c.scheduleScript(0, function (ctx) { sar(ctx, ad, liste, can); });
}

function bitir(p, can)
{
    p.setHp(Math.min(p.getMaxHp(), Math.max(p.getHp(), can)));
    p.setBurning(0);
    p.sendActionBar("§6Zaman geri sarıldı");

    halka(p.getWorld(), ALTIN, govde(p), 1.2, 30, 0);
    ses(p.getWorld(), "entity.endermen.teleport", p.getPosition(), 1, 0.6);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `tekTik`, `acKapa`, `acikOyuncu`, `govde`, `uzaklik`, `fx`, `toz`, `nokta`, `cizgi`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
