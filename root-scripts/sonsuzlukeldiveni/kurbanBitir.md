# sonsuzlukeldiveni.js — kurbanBitir() (satır 930)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function kurbanBitir(c, h, k, seq)
{
    var w = h.getWorld();
    var pos = h.getPosition();

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 40, 0.5, 0.8, 0.5, 0.05);
    par(w, "largesmoke", pos.x, pos.y + 1, pos.z, 10, 0.4, 0.7, 0.4, 0.03);

    for (var i = 0; i < 50; i++) toz(w, pos.x + rnd(-0.6, 0.6), pos.y + rnd(0, 2), pos.z + rnd(-0.6, 0.6), KUL);

    ses(w, "minecraft:entity.enderman.teleport", pos.x, pos.y, pos.z, 0.7, 0.5);

    efektAl(h, "slowness");

    if (seq.kul.length < 40) seq.kul.push({ x: pos.x, y: pos.y, z: pos.z });

    if (seq.mod === 1)
    {
        try { h.damage(1000000); } catch (err) { try { h.setHp(0); } catch (e2) { } }

        return;
    }

    // tozla\u015f: spectator + geri getirme kayd\u0131
    var kayit = tozKayitlari(c);

    kayit[lc(k.n)] = { n: k.n, u: k.u, gm0: k.gm0, x: pos.x, y: pos.y, z: pos.z, ts: simdi(), by: seq.o };
    dset(c, "ts.dust", kayit);

    try { h.setGameMode(3); } catch (e3) { }

    try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "7" + SS + "lTOZ OLDUN"); h.sendSubtitle(SS + "8Evrenin yar\u0131s\u0131ndas\u0131n..."); } catch (e4) { }
}
```
