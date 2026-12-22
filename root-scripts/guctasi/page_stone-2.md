# guctasi.js — page_stone() (satır 1296)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_stone.md)

```javascript
        g.gradient(x + 6, y + 9, 30, 30, C(0xff, 0x2a1a3e), C(0xff, 0x0d0716));
        edge(g, x + 6, y + 9, 30, 30, mix(cd.col, 0x000000, 0.3), 0xc0);
        g.shadow(x + 6, y + 9, 30, 30, C(0x30, cd.col), C(0x00, cd.col), 5);
        drawIcon(g, cd.ic, x + 10, y + 13, 3, cd.col);

        T(g, cd.n, x + 42, y + 11, 0xffffff, 0);
        T(g, cd.kind === "beam" || cd.kind === "toggle" ? cost + " enerji/sn" : cost + " enerji", x + 42, y + 22, GOLD, 0);
        g.rect(x + 42, y + 33, 8, 8, C(0xff, scol));
        T(g, state, x + 53, y + 33, scol, 0);

        for (var k = 0; k < cd.d.length; k++) T(g, cd.d[k], x + 8, y + 47 + k * 11, 0xb7a3c9, 0);

        var label = cd.kind === "toggle" ? (P.ov ? "KAPAT" : "A\u00c7") : (cd.kind === "beam" ? (P.bm > 0 ? "KES" : "ATE\u015eLE") : (cd.id === "nv" ? (P.nv ? "\u015eARJ..." : "\u015eARJ ET") : "KULLAN"));

        dbtn(g, ui, "ps." + cd.id, x + 6, y + h - 24, w - 12, 18, label, isOn ? 0x2e9e5b : cd.col, can && !(cd.id === "nv" && P.nv), cd.tip);
    }

    // alt serit
    g.gradient(124, 270, 384, 20, C(0xd0, 0x1a1030), C(0xd0, 0x0a0613));
    edge(g, 124, 270, 384, 20, 0x3a2a55, 0x90);

    var parts = [];

    if (P.bm > 0) parts.push("I\u015f\u0131n " + Math.ceil(P.bm / 20) + " sn");
    if (P.ov) parts.push("A\u015f\u0131r\u0131 Y\u00fckleme A\u00c7IK");
    if (P.nv) parts.push("Nova \u015farj\u0131 %" + Math.round(P.nv.t / NOVA_CHARGE * 100));

    T(g, parts.length > 0 ? parts.join("   \u2022   ") : "Aktif g\u00fc\u00e7 yok  \u2022  g\u00fc\u00e7ler enerji harcar, enerji kendili\u011finden yenilenir", 316, 276, parts.length > 0 ? GOLD : 0x8a7a9a, 0.5);
}
```
