# Örnek: İşaret ve dönüş

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](isaret-ve-donus.md) · [sonraki](isaret-ve-donus-3.md)

```javascript
function isaretle(c, p)
{
    var pos = p.getPosition();

    p.getStates().setString("isaret_yer", JSON.stringify({
        x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), yaw: p.getYaw(), pitch: p.getPitch()
    }));

    halka(p.getWorld(), MOR, { x: pos.x, y: pos.y + 0.1, z: pos.z }, 1, 24, 0);
    p.sendActionBar("§dYer işaretlendi");
}

function hazirlan(c, ad, yer, bas, can, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var pos = p.getPosition(), oran = tick / AYAR.hazirlik, simdiki = p.getHp();

    if (uzaklik(pos, bas) > AYAR.kipirdama || simdiki < can)
    {
        p.getStates().reset("isaret_bekleme");      // boşa giden denemede bekletme
        p.sendActionBar("§cDönüş bozuldu");
        return;
    }

    if (tick >= AYAR.hazirlik)
    {
        don(p, yer);
        return;
    }

    halka(p.getWorld(), MOR, { x: pos.x, y: pos.y + oran * 2, z: pos.z }, 1 - oran * 0.5, 10, tick * 0.3);
    p.sendActionBar("§dDönülüyor " + cubuk(oran, 20, "§d"));

    c.scheduleScript(1, function (ctx) { hazirlan(ctx, ad, yer, bas, simdiki, tick + 2); });
}

function don(p, yer)
{
    fx(p.getWorld(), "portal", govde(p), 40, 0.5, 0.5);

    p.setPosition(yer.x, yer.y, yer.z);
    p.setRotations(yer.pitch, yer.yaw, yer.yaw);
    p.setFallDistance(0);

    fx(p.getWorld(), "witchMagic", govde(p), 30, 0.5, 0.1);
    ses(p.getWorld(), "entity.endermen.teleport", yer, 1, 1.2);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `govde`, `uzaklik`, `fx`, `toz`, `nokta`, `halka`, `ses`, `cubuk`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
