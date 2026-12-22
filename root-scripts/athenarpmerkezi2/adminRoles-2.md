# athenarpmerkezi2.js — adminRoles() (satır 1708)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](adminRoles.md)

```javascript
        row.getCurrent().h(16);
        row.label(safe(rows[k].n)).h(16).color(TH.text).labelAnchor(0, 0.5);
        chip(row, ROLE_INFO[rows[k].r].name, ROLE_INFO[rows[k].r].color, 96);
        row.button("\u00c7\u0131kar").id("a.rm." + rows[k].r + "." + rows[k].n).w(50).h(16).background(0x8a3a2a);
    }

    var pg = col.row(4);

    pg.getCurrent().h(16);
    pg.button("<").id("a.prev").w(30).h(16).background(0x37474f);
    pg.label("Sayfa " + (v.apage + 1) + " / " + pages).h(16).color(TH.mute).labelAnchor(0.5, 0.5);
    pg.button(">").id("a.next").w(30).h(16).background(0x37474f);
}
```
