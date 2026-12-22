# zihingucu.js — zihinDalga() (satır 1132)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](zihinDalga-2.md)

```javascript
// ---------------------------------------------------------------- patlama / tarama
function zihinDalga(c, p)
{
    if (focusSync(p) < BURST_COST) { p.send(CHAT + "\u00a7cZihin patlamas\u0131 i\u00e7in yeterli odak\u0131n yok (" + BURST_COST + ")."); return false; }

    focusAdd(p, -BURST_COST);

    var now = worldTime(p), pos = p.getPosition(), w = p.getWorld(), name = nm(p);
    var arr = readersGet(name, now), cut = 0, i;

    for (i = 0; i < arr.length; i++)
    {
        var r = c.getServer().getPlayer(arr[i].n);

        if (!r) continue;

        var rl = jget("mz.loop." + arr[i].n);

        if (rl && rl.read && rl.read.tname === name)
        {
            rl.read = null;
            jset("mz.loop." + arr[i].n, rl);
            r.sendActionBar("");
            r.sendTitle("\u00a7cBA\u011eLANTI KOPTU");
            r.sendSubtitle("\u00a77Zihinsel bir dalga seni geri f\u0131rlatt\u0131");

            var bl = mappet.getPotion("blindness");

            if (bl) r.applyPotion(bl, 40, 0, false);

            cut++;
        }
    }

    jset("mz.readers." + name, []);

    // yakindaki oyuncular sersemler
    var all = c.getServer().getAllPlayers(), slow = mappet.getPotion("slowness");

    for (i = 0; i < all.length; i++)
    {
        var o = all[i];

        if (!o || o.isSame(p) || o.getDimension() !== p.getDimension()) continue;

        if (dist3(pos, o.getPosition()) <= 8 && !isTrusted(p, nm(o)) && slow) o.applyPotion(slow, 40, 1, false);
    }

    var T = { dust: ptype("reddust") };

    for (var ring = 1; ring <= 3; ring++)
    {
        for (var k = 0; k < 20; k++)
        {
            var a = k * Math.PI / 10;
```
