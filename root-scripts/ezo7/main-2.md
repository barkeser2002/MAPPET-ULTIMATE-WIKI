# ezo7.js — main() (satır 1358)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    ts.setString(ST_AKTIF, "1");
    ts.setString(ST_SAHIP, sahipAdi);
    ts.setString(ST_TOKEN, token);
    ts.setString(ST_BASE, hedefBase);
    ts.setString(ST_RELEASE, "0");

    mesaj(p, hedefAdi + " hedef alindi.");
    mesaj(target, "Boynunda kozmik enerji hissediyorsun.");

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.activate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    c.scheduleScript(1, function (ctx) {
        doomChokeLoop(ctx, d);
    });
}
```
