# Örnek: Avcı gözü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](avci-gozu.md) · [sonraki](avci-gozu-3.md)

```javascript
function goster(c, ad, liste, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure * 20) return;

    var m = p.getPosition(), yakin = null, enAz = 999;

    for (var i = 0; i < liste.length; i++)
    {
        var uz = uzaklik(liste[i].getPosition(), m);

        if (liste[i].getHp() > 0 && uz < enAz) { enAz = uz; yakin = liste[i]; }
    }

    if (!yakin) return;

    p.sendActionBar("§e" + yonOku(p, yakin.getPosition()) + " §f" + yakin.getName()
        + " §7" + enAz.toFixed(0) + " blok §8(" + liste.length + " canlı)");

    c.scheduleScript(4, function (ctx) { goster(ctx, ad, liste, tick + 5); });
}

// Hedefin açısını oyuncunun bakışından çıkarır, 45 derecelik dilime çevirir
function yonOku(p, hedef)
{
    var m = p.getPosition();
    var aci = Math.atan2(-(hedef.x - m.x), hedef.z - m.z) * 180 / Math.PI - p.getYaw();
    var dilim = Math.round((((aci % 360) + 360) % 360) / 45) % 8;

    return OKLAR[dilim];
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `canlilar`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
