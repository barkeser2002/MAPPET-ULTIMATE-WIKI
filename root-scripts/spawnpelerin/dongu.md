# spawnpelerin.js — dongu() (satır 602)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var acik = kostumAcik(st);
    var q = kuyrukOku(p);

    if (!acik && q.length === 0)
    {
        st.setNumber("lt_hb", 0);

        return 0;
    }

    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var dt = clamp((now - num(st, "lt_lt", now)) / 1000, 0, 1);
    var i;

    st.setNumber("lt_hb", now);
    st.setNumber("lt_lt", now);

    if (acik) kostumGorseli(p, w, tt, ayar, st);

    // g\u00fc\u00e7 kuyru\u011fu
    var kalan = [];

    for (i = 0; i < q.length; i++)
    {
        var keep = false;
        var r = q[i];

        if (r.t === "zc") keep = zcAdim(c, p, w, r, now, tt, ayar, st);
        else if (r.t === "zk") keep = zkAdim(p, w, r, now, tt);
        else if (r.t === "zm") keep = zmAdim(p, w, r, now, tt);
        else if (r.t === "dp") keep = dpAdim(p, w, r, tt, ayar, st);
        else if (r.t === "ts") keep = tsAdim(p, w, r, tt, ayar, st);

        if (keep) kalan.push(r);
    }

    kuyrukYaz(p, kalan);

    // enerji
    var gider = acik ? AYAR.kostumBakim : 0;
    var e = num(st, "lt_e", AYAR.enerjiMax) + (AYAR.yenilenme - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("lt_e", e);
    st.setNumber("lt_et", now);

    if (acik && e <= 0.5)
    {
        kostumDagit(c, p);
        mesaj(p, "Nekroplazma t\u00fckendi, kost\u00fcm da\u011f\u0131ld\u0131.");
    }

    // kanat formunda s\u00fcrekli koruma
    if (acik && ayar.form === 2 && tt % 20 === 0 && ayar.dus) efektVer(p, "jump_boost", 50, 1);

    return AYAR.dongu;
}
```
