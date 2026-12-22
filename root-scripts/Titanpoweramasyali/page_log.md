# Titanpoweramasyali.js — page_log() (satır 750)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_log(X, col)
{
    var st = X.st;
    var calib = jget(st, NS + "calib", null);
    var left = calib ? Math.max(0, Math.ceil((calib.until - nowMs()) / 1000)) : 0;
    var log = jget(st, NS + "log", []);
    var names = {toggle: "A\u00c7/KAPAT", fire: "TET\u0130KLEND\u0130", fail: "KOMUT HATASI", off: "KAPALI", skip: "ATLANDI", calib: "KAL\u0130BRASYON"};
    var cols = {toggle: 0x81d4fa, fire: 0x69f0ae, fail: 0xff8a80, off: 0x90a4ae, skip: 0xffcc80, calib: 0xce93d8};

    head(col, "Kalibrasyon");
    textBlock(col, "Olayda 'sald\u0131ran' hangi taraf, hangisi vurulan Mappet'e g\u00f6re de\u011fi\u015febilir. Kalibrasyonu ba\u015flat, ard\u0131ndan 60 sn i\u00e7inde bir MOB'a (zombi, inek...) yumruk at: script sald\u0131ran\u0131 kendisi \u00f6\u011frenir.", 0xcfd8dc);

    var r = col.row(3);

    r.getCurrent().h(18);
    btn(r, left > 0 ? "Kalibrasyon bekleniyor (" + left + " sn)" : "Kalibrasyonu Ba\u015flat (60 sn)", "tt.calib", left > 0 ? BTN.gold : BTN.blue);
    btn(r, "Yenile", "tt.refresh", BTN.neu, 70, 18);

    line(col, "\u015eu anki sald\u0131ran rol\u00fc: " + X.cf.rol, 0xce93d8, 11);

    head(col, "Son Olaylar");

    if (log.length === 0) line(col, "Hen\u00fcz olay yok.", 0x78909c);

    var rg = prange(X, "log", log.length, 6);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = log[i];

        entry(col, {
            t1: o.a + (o.b ? "  \u2192  " + o.b : ""), c1: 0xffffff,
            t2: fmtDate(o.t) + "  \u2022  " + o.i, h: 24,
            r1: names[o.k], rc: cols[o.k], rw: 92
        });
    }

    pager(col, "log", rg);
}
```
