# zamantasi.js — startRewind() (satır 921)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](startRewind-2.md)

```javascript
function startRewind(c, s, st, withBlocks)
{
    var secsBack = Math.min(st.rw, rewindCap(st));
    var recs = scopeRecords(c, s, st);

    if (recs.length === 0 && !(withBlocks && st.snap)) return "Geri sarılacak kayıt yok. Kayıt açıksa birkaç saniye bekle.";

    var cost = 15 + secsBack * 2 + (st.scope === 2 ? 15 : 0) + (withBlocks ? 20 : 0);

    if (!spend(st, cost)) return noEnergy(cost, st);

    var from = gt - secsBack * 20;
    var entries = [];
    var dim = s.getDimension();

    recs.sort(function (a, b) { return a.name < b.name ? -1 : 1; });

    for (var i = 0; i < recs.length && entries.length < MAX_REWIND_ENTRIES; i++)
    {
        var rec = recs[i];
        var win = [];

        for (var k = 0; k < rec.samples.length; k++)
        {
            if (rec.samples[k].t >= from && rec.samples[k].dim === dim) win.push(rec.samples[k]);
        }

        if (win.length < 2) continue;

        var e = rec.player ? PL[rec.name] : rec.e;

        if (e === undefined || e === null) continue;

        var path = win.slice().reverse();
        var en = { rec: rec, player: rec.player, name: rec.name, e: rec.e, path: path, idx: 0, hpEnd: win[0].hp, ai: rec.player ? true : e.isAIEnabled() };

        if (!rec.player && en.ai) e.setAIEnabled(false);

        if (rec.player) title(e, "ZAMAN GERİ SARILIYOR", secsBack + " saniye geriye...", "green");

        entries.push(en);
    }

    if (entries.length === 0 && !(withBlocks && st.snap)) return "Bu süre için yeterli geçmiş yok.";

    rewinds.push({ owner: s.getName(), entries: entries, t: 0 });

    var p = s.getPosition();
```
