# Örnek: Yer değiştirme

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yer-degistirme.md) · [sonraki](yer-degistirme-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var iz = p.rayTrace(AYAR.menzil);
    var hedef = iz && iz.isEntity() ? iz.getEntity() : null;

    if (!hedefMi(hedef, p))
    {
        p.sendActionBar("§cBir canlıya bakmalısın");
        return;
    }

    if (!hazirMi(p, "yerdegis_bekleme", AYAR.bekleme)) return;

    var w = p.getWorld(), a = p.getPosition(), b = hedef.getPosition();

    p.dismount();
    hedef.dismount();

    tasi(p, b);
    tasi(hedef, a);

    if (AYAR.sersem > 0) hedef.applyPotion(mappet.getPotion("nausea"), AYAR.sersem * 20, 0, false);

    izCiz(w, a, b);
    ses(w, "entity.endermen.teleport", a, 1, 0.8);
    ses(w, "entity.endermen.teleport", b, 1, 1.4);
}

function tasi(e, yer)
{
    e.setPosition(yer.x, yer.y, yer.z);
    e.setMotion(0, 0, 0);
    e.setFallDistance(0);
}

// İki yer arasında birbirine dolanan iki sarmal
function izCiz(w, a, b)
{
    var uz = Math.max(1, uzaklik(a, b));
    var yanX = -(b.z - a.z) / uz, yanZ = (b.x - a.x) / uz;
    var n = Math.min(60, Math.ceil(uz * 4));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n, d = Math.sin(t * Math.PI * 4) * 0.6, y = Math.cos(t * Math.PI * 4) * 0.6;
        var m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t + 1, z: a.z + (b.z - a.z) * t };

        toz(w, { x: m.x + yanX * d, y: m.y + y, z: m.z + yanZ * d }, MAVI);
        toz(w, { x: m.x - yanX * d, y: m.y - y, z: m.z - yanZ * d }, TURUNCU);
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
