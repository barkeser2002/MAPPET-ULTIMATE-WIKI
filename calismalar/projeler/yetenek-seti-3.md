# Proje P2: Yetenek seti

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](yetenek-seti-2.md) · [sonraki](yetenek-seti-4.md)

## Adım 2: üç yetenek

```javascript
function atil(c)
{
    var p = oyuncu(c);

    if (!p || !kullan(p, "atil")) return;

    var b = p.getLook();

    p.setMotion(b.x * 1.8, b.y * 0.5 + 0.25, b.z * 1.8);
    p.setFallDistance(0);
}

function dalga(c)
{
    var p = oyuncu(c);

    if (!p || !kullan(p, "dalga")) return;

    var pos = p.getPosition(), liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, 5);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e.isLivingBase() || e.isSame(p)) continue;

        var ep = e.getPosition(), dx = ep.x - pos.x, dz = ep.z - pos.z;
        var uzak = Math.sqrt(dx * dx + dz * dz) || 1;

        e.addMotion(dx / uzak * 0.9, 0.4, dz / uzak * 0.9);
        e.damageAs(p, 4);
    }

    c.getWorld().playSound("minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 1, 1.2);
}

function kalkan(c)
{
    var p = oyuncu(c);

    if (!p || !kullan(p, "kalkan")) return;

    p.getStates().setNumber("kalkan_sarj", 3);
    p.getStates().setNumber("kalkan_bitis", Date.now() + 20000);
}
```

Her fonksiyonun ilk iki satırı aynıdır ve başka denetim içermez. Yeteneğin kendisi, yapabildiği kesinleştikten sonra başlar. Şok dalgasının tick tick yayılan hali [O6](../orta/genisleyen-halka.md)'da.

## Adım 3: tek eşyada birden çok giriş

```javascript
function sagTik(c)
{
    var p = oyuncu(c);

    if (!p) return;
    if (c.getValue("block") !== null) c.cancel();      // sandık açılmasın, blok konmasın

    if (p.isSneaking()) dalga(c);
    else atil(c);
}
```
