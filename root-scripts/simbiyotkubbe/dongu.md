# simbiyotkubbe.js — dongu() (satır 382)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// d\u00f6nd\u00fcrd\u00fc\u011f\u00fc de\u011fer: bir sonraki \u00e7a\u011fr\u0131ya kadar tick (0 = d\u00f6ng\u00fc biter)
function dongu(c)
{
    var st = ST(c);

    if (!aktifMi(st)) return 0;

    var now = simdi();

    st.setNumber("kb.hb", now);

    var ayar = ayarOku(st);
    var faz = num(st, "kb.faz", 1);
    var gecen = (now - num(st, "kb.ft", now)) / 1000;
    var ps = oyuncular(c);
    var ws = dunyalar(ps);

    if (faz === 1) return fazKararma(c, st, ps, ws, ayar, gecen);
    if (faz === 2) return fazAktif(c, st, ps, ws, ayar, now);

    return fazCozulme(c, st, ps, ws, ayar, gecen);
}
```
