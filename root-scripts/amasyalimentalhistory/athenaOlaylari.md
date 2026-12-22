# amasyalimentalhistory.js — athenaOlaylari() (satır 584)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function athenaOlaylari(c, ad)
{
    var cikti = [];

    if (!AYAR.athena) return cikti;

    try
    {
        var ks = Java.from(SS(c).keys());
        var st = SS(c);

        for (var i = 0; i < ks.length; i++)
        {
            var k = String(ks[i]);

            if (k.indexOf("ar_log_") === 0)
            {
                var o = jparse(st.getString(k), null);

                if (o !== null && lc(o.kim) === lc(ad) && o.t) cikti.push({ t: o.t, k: "rp", m: temiz(o.m, 120) });
            }
            else if (k.indexOf("ar_ihlal_") === 0)
            {
                var ih = jparse(st.getString(k), null);

                if (ih !== null && lc(ih.hedef) === lc(ad) && ih.t) cikti.push({ t: ih.t, k: "ceza", m: "Sicile işlendi: " + ih.ceza + (ih.kural ? " (" + ih.kural + ")" : "") + (ih.not ? " - " + temiz(ih.not, 60) : "") });
            }
            else if (k.indexOf("ar_rapor_") === 0)
            {
                var r = jparse(st.getString(k), null);

                if (r !== null && lc(r.hedef) === lc(ad) && r.t) cikti.push({ t: r.t, k: "ceza", m: "Hakkında RP ihlali raporu verildi." });
            }
        }
    }
    catch (err) {}

    return cikti;
}
```
