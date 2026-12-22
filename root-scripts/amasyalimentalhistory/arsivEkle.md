# amasyalimentalhistory.js — arsivEkle() (satır 2633)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function arsivEkle(c, op, sn)
{
    var st = SS(c);
    var l = jparse(st.getString("mh_arsiv"), []);
    var id = Number(st.getNumber("mh_ars_seq")) + 1;

    st.setNumber("mh_ars_seq", id);

    var ozet = ozetSatirlari(c, sn).join("\n");

    st.setString("mh_ars_" + id, JSON.stringify({ id: id, t: simdi(), op: String(op.getName()), hedef: sn.ad, sev: sn.film.seviye, ozet: ozet.substring(0, 1400) }));
    l.push({ id: id, hedef: sn.ad, t: simdi() });

    while (l.length > AYAR.arsivMax)
    {
        var eski = l.shift();

        st.reset("mh_ars_" + eski.id);
    }

    st.setString("mh_arsiv", JSON.stringify(l));

    return id;
}
```
