# codemanskilltree.js — cizBildirim() (satır 1507)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizBildirim.md)

```javascript
        kutu(g, x, y, w, h, 0xf0100809);
    }
    kutu(g, x, y, w, 1, col);
    kutu(g, x, y + h - 1, w, 1, renkA(col, 0xa0, 0.7));
    kutu(g, x, y, 2, h, col);
    var iy = R(y + h / 2);
    if (dok) {
        resimM(g, "ui/elmas", x + 15, iy, 22, renkA(col, 255, 0.9));
        resimM(g, "ui/elmas", x + 15, iy, 18, 0xff140a0c);
        resimM(g, "ikon/" + tr[1], x + 15, iy, 11, col);
    } else {
        glif(g, tr[1], x + 15, iy, 1, col);
    }
    yaz(g, b.b || tr[2], x + 30, y + 4, col);
    for (var i = 0; i < satir.length; i++) yaz(g, satir[i], x + 30, y + 15 + i * 10, TEMA.beyaz);
}
```
