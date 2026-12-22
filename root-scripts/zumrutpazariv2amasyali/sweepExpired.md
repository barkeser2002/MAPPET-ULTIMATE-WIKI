# zumrutpazariv2amasyali.js — sweepExpired() (satır 403)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// suresi dolan ilanlari kaldirir ve esyalari sahiplerine iade eder
function sweepExpired(c)
{
    var st = c.getServer().getStates();
    var now = new Date().getTime();
    var all = allListings(st);

    for (var i = 0; i < all.length; i++)
    {
        var l = all[i];

        if (!isExpired(l, now)) continue;

        st.reset("market.l." + l.id);
        returnItem(c, l.sid, l.sn, l.i, "S\u00fcresi dolan ilan\u0131n envanterine d\u00f6nd\u00fc: " + l.n);
    }
}
```
