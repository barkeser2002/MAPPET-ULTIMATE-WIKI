# mask.js — doStun() (satır 324)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doStun-2.md)

```javascript
// Maskeli kisinin Grand Master'i carptirmasi
function doStun(c, p)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(p.getUniqueId());

    if (!wearsMask(p)) return res(false, "Kafanda Grand Master'\u0131n maskesi yok.");

    var cdKey = NS + "cd." + uid;
    var cdLeft = secLeft(gnum(cdKey));

    if (cdLeft > 0) return res(false, "G\u00fc\u00e7 hen\u00fcz haz\u0131r de\u011fil: " + cdLeft + " sn bekle.");

    var list = c.getServer().getAllPlayers();
    var best = null, bd = 1e9, online = false;

    for (var i = 0; i < list.size(); i++)
    {
        var gm = list.get(i);

        if (!isGM(cf, String(gm.getName()))) continue;

        online = true;

        if (!sameWorld(gm, p)) continue;

        var d = dist(gm.getPosition(), p.getPosition());

        if (d <= cf.range && d < bd) { best = gm; bd = d; }
    }

    if (!online) return res(false, "Grand Master \u015fu anda \u00e7evrimd\u0131\u015f\u0131.");
    if (!best) return res(false, "Grand Master menzilde de\u011fil (" + cf.range + " blok).");

    var gUid = String(best.getUniqueId());
    var stLeft = secLeft(gnum(NS + "st." + gUid));

    if (stLeft > 0) return res(false, "Grand Master zaten \u00e7arp\u0131lm\u0131\u015f durumda (" + stLeft + " sn).");

    var ticks = cf.stun * 20;

    applyFx(best, "slowness", ticks, cf.level);
    applyFx(best, "jump_boost", ticks, 128);
    applyFx(best, "mining_fatigue", ticks, 3);
    applyFx(best, "weakness", ticks, 3);

    try
    {
        var w = best.getWorld(), bp = best.getPosition();
```
