# spawnpelerin.js — zincirAt() (satır 465)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 1) ZINCIR
function zincirAt(c, p, ayar)
{
    var w = p.getWorld();
    var pos = p.getPosition();
    var r;

    try { r = p.rayTrace(ayar.rng); } catch (err) { mesaj(p, "Hedef al\u0131namad\u0131."); return false; }

    var now = simdi();

    ses(w, "minecraft:entity.iron_golem.attack", pos.x, pos.y, pos.z, 0.8, 0.6);
    ses(w, "minecraft:block.chain.break", pos.x, pos.y, pos.z, 0.5, 0.8);

    if (r.isEntity() && gecerli(p, r.getEntity()))
    {
        var h = r.getEntity();

        kuyrugaEkle(p, { t: "zc", u: String(h.getUniqueId()), n: String(h.getName()), t0: now, c: 0, bit: 0 });

        try { h.lockPosition(h.getPosition().x, h.getPosition().y, h.getPosition().z); } catch (e2) { }

        if (ayar.notify && h.isPlayer())
        {
            try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "4" + SS + "lZ\u0130NC\u0130RLEND\u0130N"); h.sendSubtitle(SS + "7Leetha seni kendine \u00e7ekiyor"); } catch (e3) { }
        }

        mesaj(p, h.getName() + " zincirlendi!");

        return true;
    }

    if (r.isBlock())
    {
        var hp = r.getHitPosition();

        kuyrugaEkle(p, { t: "zk", ax: hp.x, ay: hp.y, az: hp.z, t0: now });
        mesaj(p, "Zincir tak\u0131ld\u0131: kendini f\u0131rlat\u0131yorsun!");

        return true;
    }

    // \u0131skalad\u0131: zincir sallan\u0131p geri \u00e7ekilir (g\u00f6rsel)
    var look = p.getLook();

    kuyrugaEkle(p, { t: "zm", t0: now, ax: pos.x + Number(look.x) * ayar.rng, ay: pos.y + 1.2 + Number(look.y) * ayar.rng, az: pos.z + Number(look.z) * ayar.rng });
    mesaj(p, "Zincir bo\u015fa gitti.");

    return true;
}
```
