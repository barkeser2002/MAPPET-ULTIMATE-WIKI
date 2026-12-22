# spawn.js — dongu() (satır 587)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var acik = auraAcik(st);
    var q = kuyrukOku(p);

    if (!acik && q.length === 0)
    {
        st.setNumber("hs_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "hs_lt", now)) / 1000, 0, 1);
    var yeni = [];
    var kalan = [];
    var i;

    st.setNumber("hs_hb", now);
    st.setNumber("hs_lt", now);

    if (acik) auraGorseli(p, w, tt, ayar);

    for (i = 0; i < q.length; i++)
    {
        var r = q[i], keep = false;

        if (r.t === "bl") keep = blAdim(p, w, r, tt, ayar, st, yeni);
        else if (r.t === "bx") keep = bxAdim(w, r, tt);
        else if (r.t === "hf") keep = hfAdim(p, w, r, tt, ayar, st);
        else if (r.t === "ir") keep = irAdim(p, w, r, tt, ayar, st);

        if (keep) kalan.push(r);
    }

    kuyrukYaz(p, kalan.concat(yeni));

    // enerji
    var gider = acik ? AYAR.auraBakim : 0;
    var e = num(st, "hs_e", AYAR.enerjiMax) + (AYAR.yenilenme - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("hs_e", e);
    st.setNumber("hs_et", now);

    if (acik && e <= 0.5)
    {
        auraKapat(c, p);
        mesaj(p, "Nekroplazma t\u00fckendi, aura s\u00f6nd\u00fc.");
    }

    return AYAR.dongu;
}
```
