# PhantomDesync.js — main() (satır 97)

[← PhantomDesync.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("pd_aktif") === 1)
    {
        p.send("Phantom Desync zaten calisiyor.");
        return;
    }

    d.setNumber("pd_aktif", 1);

    var w = c.getWorld();
    var kayit = [];
    var n = 0;
    var TOPLAM = DONGU_SAYISI * DONGU_SURE;

    p.send("Phantom Desync: gerceklikten kopuyorsun...");

    function dongu(ctx)
    {
        var pos = p.getPosition();
        var faz = n % DONGU_SURE;

        if (faz === 0)
        {
            komut(p, "effect " + SELF + " minecraft:resistance 2 4 true");
            komut(p, "effect " + SELF + " minecraft:invisibility 2 0 true");
            ses(w, "entity.endermen.teleport", pos.x, pos.y, pos.z, 4, 0.6 + Math.random() * 0.8);

            for (var s = 0; s < 4; s++)
            {
                var a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 5;
                var fx = pos.x + Math.cos(a) * r, fz = pos.z + Math.sin(a) * r;

                parc(w, "portal", fx, pos.y + 1, fz, 40, 0.3, 0.8, 0.3, 0.3);
                parc(w, "endRod", fx, pos.y + 1, fz, 12, 0.2, 0.9, 0.2, 0.02);
                parc(w, "reddust", fx, pos.y + 1.5, fz, 6, 0.2, 0.5, 0.2, 0);
            }
        }

        if (faz % 5 === 0)
        {
            komut(p, "effect " + SELF + " minecraft:resistance 2 4 true");
        }

        parc(w, "portal", pos.x, pos.y + 1, pos.z, 10, 0.4, 0.8, 0.4, 0.4);
        parc(w, "enchantmenttable", pos.x, pos.y + 1, pos.z, 6, 0.5, 0.9, 0.5, 0.2);
```
