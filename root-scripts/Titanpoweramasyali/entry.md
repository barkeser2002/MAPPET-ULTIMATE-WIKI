# Titanpoweramasyali.js — entry() (satır 390)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Liste satiri: [ikon] [iki satir bilgi] [sag deger] [butonlar]
function entry(col, o)
{
    var h = o.h || 26;
    var half = Math.floor(h / 2);
    var bg = o.bg === undefined ? C(0x55, 0x14202c) : o.bg;
    var rw = o.r1 !== undefined ? (o.rw || 78) : 0;
    var bw = 0;

    if (o.btn)
    {
        for (var i = 0; i < o.btn.length; i++) bw += (o.btn[i][3] || 60) + 2;
    }

    var iw = CW - (o.item ? 28 : 0) - (rw ? rw + 4 : 0) - (bw ? bw + 4 : 0);
    var row = col.row(4);

    row.getCurrent().h(h);

    if (o.item) row.item(o.item).wh(24, 24).enabled(false);

    var info = row.column(0);

    info.getCurrent().w(iw);
    info.label(String(o.t1)).h(half).color(o.c1 === undefined ? 0xffffff : o.c1).background(bg);
    info.label(String(o.t2 === undefined ? "" : o.t2)).h(h - half).color(o.c2 === undefined ? 0x90a4ae : o.c2).background(bg);

    if (rw)
    {
        var rc = row.column(0);

        rc.getCurrent().w(rw);
        rc.label(String(o.r1)).h(half).color(o.rc === undefined ? 0x69f0ae : o.rc).background(bg).labelAnchor(0.5, 0.5);
        rc.label(String(o.r2 === undefined ? "" : o.r2)).h(h - half).color(o.rc2 === undefined ? 0x80cbc4 : o.rc2).background(bg).labelAnchor(0.5, 0.5);
    }

    if (bw)
    {
        var br = row.row(2);

        br.getCurrent().w(bw);

        for (var j = 0; j < o.btn.length; j++)
        {
            var b = o.btn[j];
            var x = br.button(b[0]).id(b[1]).h(h).background(b[2] === undefined ? BTN.neu : b[2]);

            if (b[3]) x.w(b[3]);
            if (b[4]) x.enabled(false);
        }
    }
}
```
