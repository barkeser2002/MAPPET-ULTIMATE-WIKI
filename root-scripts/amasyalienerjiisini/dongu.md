# amasyalienerjiisini.js — dongu() (satır 546)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// dondurdu\u011fu de\u011fer: sonraki \u00e7a\u011fr\u0131ya tick (0 = d\u00f6ng\u00fc biter)
function dongu(c)
{
    var p0 = c.getSubject();

    if (p0 === null || p0 === undefined) return 0;

    var p = cevrimici(c, p0.getName());

    if (p === null || p === undefined) return 0;

    var st = p.getStates();
    var now = simdi();
    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var isinlar = isinlariOku(p);
    var kalkan = kalkanDurumu(st) === 1;

    st.setNumber("eb_hb", now);

    if (kalkan === false && mk.length === 0 && isinlar.length === 0)
    {
        st.setNumber("eb_hb", 0);   // d\u00f6ng\u00fc bitti: bir sonraki eylem hemen yeniden ba\u015flatabilsin

        return 0;
    }

    var pos = p.getPosition();

    // 1) enerji k\u00fcreleri (hedef/ate\u015f/kalkan varken)
    orbGorseli(w, p, pos, ayar, tt);

    // 2) hedef i\u015faretleri
    if (mk.length > 0 && tt % 4 === 0) isaretGorseli(c, w, mk, ayar, tt, st);

    // 3) i\u015f\u0131nlar
    if (isinlar.length > 0)
    {
        var kalanlar = [];

        for (var i = 0; i < isinlar.length; i++)
        {
            var b = isinlar[i];
            var yas = tt - b.t;

            if (yas < 0) { kalanlar.push(b); continue; }

            isinCiz(c, p, w, b, yas, ayar, tt);

            if (yas >= AYAR.isinGecikmeTick && !b.d)
            {
                b.d = 1;
                darbe(c, p, w, b, ayar, st);
            }

            if (yas <= AYAR.isinSureTick) kalanlar.push(b);
        }

        isinlariYaz(p, kalanlar);
    }

    // 4) kalkan
    if (kalkan) kalkanAdim(c, p, w, st, ayar, now, tt, pos);

    // 5) HUD
    if (tt % 10 === 0) hud(p, st, mk.length);

    return AYAR.dongu;
}
```
