# sonsuzlukeldiveni.js — dongu() (satır 498)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c)
{
    var seq = dget(c, "ts.seq", null);
    var st = ST(c);

    if (seq === null) { st.setNumber("ts.hb", 0); return 0; }

    var now = simdi();
    var el = (now - seq.t0) / 1000;
    var f = seq.f;
    var CH = 8 * f, FL = 1.5 * f, DS = CH + FL, DE = DS + 8.2 * f, END = DE + 8 * f;
    var ps = oyuncular(c);
    var ws = dunyalar(ps);
    var owner = null;
    var i;

    st.setNumber("ts.hb", now);

    for (i = 0; i < ps.length; i++) if (lc(ps[i].getName()) === lc(seq.o)) owner = ps[i];

    // g\u00f6ky\u00fcz\u00fc
    // prova: her \u015fey sadece sahibine g\u00f6sterilir
    if (seq.pro)
    {
        ps = owner !== null ? [owner] : [];
        ws = owner !== null ? dunyalar([owner]) : {};
    }

    if (seq.sky && !seq.pro && el < END) gokyuzu(ws, seq, el, CH);

    if (el < CH) sarj(ps, ws, owner, seq, el, CH);
    else
    {
        if (!seq.snapped) { seq.snapped = 1; sakmaAni(ps, owner); }
        if (el >= DS && !seq.mobDone) { seq.mobDone = 1; if (seq.mob && !seq.pro) mobSec(ps, seq); }

        if (el >= DS) { if (!seq.pro) tozlasma(c, ps, seq, el, DS); }
        else flas(ps, owner, (el - CH) / FL);

        if (el >= DE && !seq.sess)
        {
            seq.sess = 1;

            if (seq.pro) provaOzet(owner, seq);
            else sessizlik(c, ps, seq);
        }

        if (el >= DE && !seq.pro) kulBulutu(ws, seq);
    }

    if (el >= END)
    {
        bitir(c, ps, ws, seq);

        return 0;
    }

    dset(c, "ts.seq", seq);

    return AYAR.dongu;
}
```
