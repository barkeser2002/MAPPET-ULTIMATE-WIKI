# Örnek: Tuzak rünü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](tuzak-runesi-2.md) · [sonraki](tuzak-runesi-4.md)

```javascript
// Ayak ucuna bakar: getEntities gövde ortasını ölçtüğü için uzun moblar kaçardı
function basiyor(e, m)
{
    var pos = e.getPosition(), dx = pos.x - m.x, dz = pos.z - m.z;

    return Math.abs(pos.y - m.y) < 0.8 && Math.sqrt(dx * dx + dz * dz) < AYAR.yaricap;
}

// İlk değer oyuncu olunca parçacığı yalnızca o oyuncu görür
function goster(w, p, m, tick)
{
    var tur = mappet.getParticleType("reddust");

    for (var i = 0; i < 8; i++)
    {
        var a = i / 8 * Math.PI * 2 + tick * 0.02;

        w.spawnParticles(p, tur, true, m.x + Math.cos(a) * 0.45, m.y, m.z + Math.sin(a) * 0.45, 0, RENK[0], RENK[1], RENK[2], 1);
    }
}

function yakala(c, w, p, e, m)
{
    e.damageAs(p, AYAR.hasar);
    e.applyPotion(mappet.getPotion("slowness"), AYAR.kok * 20, 9, false);

    // 128 oyuncunun zıplamasını engeller; mobda tersine göğe fırlatır, ona verilmez
    if (e.isPlayer()) e.applyPotion(mappet.getPotion("jump_boost"), AYAR.kok * 20, 128, false);


    ses(w, "entity.evocation_fangs.attack", m, 1, 0.8);
    p.sendActionBar("§dRün tetiklendi: §f" + e.getName());
    kokler(c, e, 0);
}

function kokler(c, e, tick)
{
    if (tick >= AYAR.kok * 20 || e.getHp() <= 0) return;

    var pos = e.getPosition();

    for (var i = 0; i < 4; i++)
    {
        var a = i / 4 * Math.PI * 2;

        cizgi(c.getWorld(), RENK, { x: pos.x + Math.cos(a), y: pos.y, z: pos.z + Math.sin(a) },
            { x: pos.x, y: pos.y + 0.9, z: pos.z }, 0.25);
    }

    c.scheduleScript(4, function (ctx) { kokler(ctx, e, tick + 5); });
}
```
