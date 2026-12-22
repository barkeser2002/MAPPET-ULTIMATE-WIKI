# Örnek: Meteor yağmuru

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](meteor-yagmuru-2.md) · [sonraki](meteor-yagmuru-4.md)

```javascript
// kalan: 1 tepede, 0 yerde
function kayacCiz(w, yer, aci, kalan)
{
    var m = {
        x: yer.x + Math.cos(aci) * kalan * 6,
        y: yer.y + kalan * AYAR.yukseklik,
        z: yer.z + Math.sin(aci) * kalan * 6
    };

    fx(w, "lava", m, 3, 0.2, 0);
    fx(w, "flame", m, 18, 0.35, 0.03);
    fx(w, "largesmoke", { x: m.x, y: m.y + 1.2, z: m.z }, 6, 0.3, 0.02);
}

function carp(c, ad, w, yer)
{
    var p = c.getServer().getPlayer(ad);

    fx(w, "hugeexplosion", yer, 1, 0, 0);
    fx(w, "lava", yer, 20, 0.8, 0);
    ses(w, "entity.generic.explode", yer, 3, 0.7 + Math.random() * 0.3);

    if (AYAR.araziBoz) w.explode(yer.x, yer.y, yer.z, 2.5, false, true);
    if (!p) return;

    var liste = canlilar(w, yer, AYAR.yaricap, p);

    for (var i = 0; i < liste.length; i++)
    {
        var yakinlik = 1 - Math.min(1, uzaklik(liste[i].getPosition(), yer) / AYAR.yaricap) * 0.5;

        liste[i].damageAs(p, AYAR.hasar * yakinlik);
        liste[i].setBurning(3);
        savur(liste[i], yer, 0.7, 0.5);
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `canlilar`, `savur`, `doluMu`, `zeminBul`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
