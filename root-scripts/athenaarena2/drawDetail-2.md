# athenaarena2.js — drawDetail() (satır 656)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](drawDetail.md) · [sonraki](drawDetail-3.md)

```javascript
            R(g, tr[0] - 1, tr[1] - 1, tr[2] + 2, tr[3] + 2, C(0xff, on ? col : 0x3b4778));
            GR(g, tr[0], tr[1], tr[2], tr[3], C(0xff, on ? mix(col, 0x000000, 0.45) : 0x1a2142), C(0xff, on ? mix(col, 0x000000, 0.7) : 0x0e1329));
            TX(g, item.views[t].n, tr[0] + tr[2] / 2, tr[1] + 3, on ? 0xffffff : 0x8c9bd6, 0.5, 0);
        }

        TX(g, "V: de\u011fi\u015ftir", 248, 265, 0x4a557f);
    }
    else TX(g, (st.sel + 1) + " / " + ids.length, 210, 263, 0x607098, 0.5, 0);

    // sag kolon
    var x0 = 312, y = 68, lines = item.name, i;

    for (i = 0; i < lines.length; i++)
    {
        pixelText(g, trUpper(lines[i]), x0, y, 2, 0xfff3c4, 0xe0a82e, C(0xc0, 0x000000));
        y += 22;
    }

    GR(g, x0, y + 1, 150, 1, C(0xff, 0xe8c35a), C(0x00, 0xe8c35a), true);
    y += 7;

    var tw = item.cat === 2 ? 84 : 66;

    R(g, x0, y, tw, 11, C(0xff, mix(col, 0x000000, 0.5)));
    border(g, x0, y, tw, 11, 1, C(0xff, col));
    TX(g, item.tag, x0 + tw / 2, y + 2, 0xffffff, 0.5, 0);

    y += 17;

    var wl = wrap(item.desc, 26), maxL = Math.max(3, Math.floor((188 - y) / 10));

    for (i = 0; i < wl.length && i < maxL; i++) { TX(g, wl[i], x0, y, 0xcfd8f0); y += 10; }

    y = 192;

    for (var f = 0; f < item.feats.length; f++)
    {
        R(g, x0 + 1, y + 3, 3, 3, C(0xff, col));
        TX(g, item.feats[f], x0 + 9, y, 0xaab4d8);
        y += 11;
    }

    // NOT kutusu
    var ny = 218, nh = 36;
```
