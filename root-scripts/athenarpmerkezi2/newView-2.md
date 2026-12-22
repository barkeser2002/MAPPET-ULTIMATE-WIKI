# athenarpmerkezi2.js — newView() (satır 1330)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](newView.md)

```javascript
        if (fd.t === "text")
        {
            col.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16);
        }
        else if (fd.t === "area")
        {
            col.textarea(val === undefined ? "" : String(val)).id("f." + fd.k).h(46);
        }
        else if (fd.t === "pick")
        {
            var idx = clamp(Math.floor(Number(val) || 0), 0, fd.o.length - 1);

            col.button(fd.o[idx] + "   (de\u011fi\u015ftir)").id("fp." + fd.k).h(16).background(0x1a2447);
        }
        else if (fd.t === "player")
        {
            var pr = col.row(4);

            pr.getCurrent().h(16);
            pr.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16);
            pr.button("Oyuncu se\u00e7").id("fplayer." + fd.k).w(72).h(16).background(0x1a2447);
        }
        else if (fd.t === "coords")
        {
            var cr = col.row(4);

            cr.getCurrent().h(16);
            cr.textbox(val === undefined ? "" : String(val)).id("f." + fd.k).h(16).tooltip("\u00d6rnek: 120 64 -300");
            cr.button("Konumum").id("fcoords." + fd.k).w(64).h(16).background(0x1a2447);
        }
    }

    var br = col.row(4);

    br.getCurrent().h(22);
    br.button("Talebi G\u00f6nder").id("fsubmit").h(22).background(0x00a152);
    br.button("Vazge\u00e7").id("nback2").w(70).h(22).background(0x455a64);
}
```
