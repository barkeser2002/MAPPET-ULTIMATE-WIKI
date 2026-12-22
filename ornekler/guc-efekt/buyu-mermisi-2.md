# Örnek: Büyü mermisi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](buyu-mermisi.md) · [sonraki](buyu-mermisi-3.md)

```javascript
var TURLER = {
    ates: { hiz: 1.4, hasar: 6, yaricap: 2.5, renk: [1, 0.45, 0.05], iz: "flame", ses: "entity.blaze.shoot",
        etki: function (e, m) { e.setBurning(4); } },
    buz: { hiz: 1.8, hasar: 4, yaricap: 2, renk: [0.5, 0.85, 1], iz: "snowshovel", ses: "block.glass.break",
        etki: function (e, m) { e.applyPotion(mappet.getPotion("slowness"), 80, 3, true); } },
    zehir: { hiz: 1, hasar: 2, yaricap: 3.5, renk: [0.35, 0.8, 0.1], iz: "slime", ses: "entity.slime.squish",
        etki: function (e, m) { e.applyPotion(mappet.getPotion("poison"), 100, 1, true); } },
    ruzgar: { hiz: 2.4, hasar: 2, yaricap: 3, renk: [0.9, 1, 0.95], iz: "cloud", ses: "entity.bat.takeoff",
        etki: function (e, m) { savur(e, m, 1.4, 0.6); } }
};

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "mermi_bekleme", AYAR.bekleme)) return;

    var tur = TURLER[String(c.getValue("tur") || "ates")] || TURLER.ates;
    var yon = p.getLook(), bas = ileri(goz(p), yon, 0.8);

    bas = engel(p.getWorld(), goz(p), bas) || bas;      // kapıya dayanmışken öbür yanında başlamasın

    p.swingArm();
    ses(p.getWorld(), tur.ses, bas, 1, 1);

    uc(c, String(p.getName()), bas, { x: yon.x, y: yon.y, z: yon.z }, tur, 0);
}
```
