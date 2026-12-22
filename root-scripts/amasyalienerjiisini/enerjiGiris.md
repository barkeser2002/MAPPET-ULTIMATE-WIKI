# amasyalienerjiisini.js — enerjiGiris() (satır 1545)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();

        // \u00e7\u0131kt\u0131\u011f\u0131nda a\u00e7\u0131k kalm\u0131\u015f kalkan: s\u0131f\u0131rla
        if (kalkanDurumu(st) === 1) { st.setNumber("eb_sk", 0); efektAl(p, "resistance"); }

        st.setNumber("eb_hb", 0);

        if (isaretOku(st).length > 0) loopBaslat(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
