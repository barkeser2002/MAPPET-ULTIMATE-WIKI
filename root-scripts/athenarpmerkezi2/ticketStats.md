# athenarpmerkezi2.js — ticketStats() (satır 1008)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- istatistik
function ticketStats(all)
{
    var s = { total: all.length, byStatus: {}, byType: {}, avgHours: 0, staff: {}, rateAvg: 0, rateN: 0 };
    var sum = 0, n = 0;
    var i;

    for (i = 0; i < STATUS_KEYS.length; i++) s.byStatus[STATUS_KEYS[i]] = 0;
    for (i = 0; i < TYPE_KEYS.length; i++) s.byType[TYPE_KEYS[i]] = 0;

    for (i = 0; i < all.length; i++)
    {
        var t = all[i];

        s.byStatus[t.st]++;
        s.byType[t.ty]++;

        if (t.st === "done" && t.dn)
        {
            sum += (t.dn - t.c) / HOUR;
            n++;

            var k = lower(t.dby || t.as || "?");

            if (!s.staff[k]) s.staff[k] = { done: 0, rs: 0, rn: 0 };

            s.staff[k].done++;

            if (t.rate)
            {
                s.staff[k].rs += t.rate;
                s.staff[k].rn++;
                s.rateAvg += t.rate;
                s.rateN++;
            }
        }
    }

    s.avgHours = n > 0 ? sum / n : 0;
    s.rateAvg = s.rateN > 0 ? s.rateAvg / s.rateN : 0;

    return s;
}
```
