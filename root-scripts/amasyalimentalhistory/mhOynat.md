# amasyalimentalhistory.js — mhOynat() (satır 2744)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Otomatik oynatma
function mhOynat(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);

        if (Number(st.getNumber("mh_oyna")) !== 1) return;

        var sn = filmSnapshot(c, p);

        if (sn === null) { st.setNumber("mh_oyna", 0); return; }

        var idx = (Number(st.getNumber("mh_idx")) || 0) + 1;

        if (idx >= sn.kareler.length - 1)
        {
            st.setNumber("mh_idx", Math.max(0, sn.kareler.length - 1));
            st.setNumber("mh_oyna", 0);
            st.setString("mh_msg", "§7Film sona erdi.");
            arayuzAc(c);

            return;
        }

        st.setNumber("mh_idx", idx);
        arayuzAc(c);
        c.scheduleScript("mhOynat", Math.max(10, Math.round(AYAR.oynatSn * HIZLAR[Number(st.getNumber("mh_hiz")) % HIZLAR.length][1] * 20)));
    }
    catch (err) { hataGoster(c, "oynat", err); }
}
```
