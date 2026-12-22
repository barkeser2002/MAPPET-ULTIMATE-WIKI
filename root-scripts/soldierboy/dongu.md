# soldierboy.js — dongu() (satır 652)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var sarjda = sarjDevam(st);
    var q = kuyrukOku(p);

    if (!sarjda && q.length === 0)
    {
        st.setNumber("sb_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "sb_lt", now)) / 1000, 0, 1);
    var kalan = [];

    st.setNumber("sb_hb", now);
    st.setNumber("sb_lt", now);

    if (sarjda) sarjAdim(c, p, w, st, tt, dt, ayar);

    for (var i = 0; i < q.length; i++)
    {
        if (q[i].t === "pl" && plAdim(c, p, w, q[i], tt, ayar, st)) kalan.push(q[i]);
    }

    kuyrukYaz(p, kalan);

    return AYAR.dongu;
}
```
