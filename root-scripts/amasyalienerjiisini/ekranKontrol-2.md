# amasyalienerjiisini.js — ekranKontrol() (satır 1327)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranKontrol.md)

```javascript
    // hedef listesi
    S.text(SS + "lHedefler", 224, 156, TH.text);

    var pos = p.getPosition();

    if (mk.length === 0)
    {
        S.text("\u0130\u015faretli hedef yok.", 336, 192, TH.faint, 0.5);
        S.text("Bir yere bak ve \u201c\u0130\u015faretle\u201d.", 336, 205, TH.faint, 0.5);
    }

    for (var i = 0; i < mk.length; i++)
    {
        var y = 168 + i * 16;
        var m = mk[i];
        var d = Math.sqrt(Math.pow(m.x - pos.x, 2) + Math.pow(m.y - pos.y, 2) + Math.pow(m.z - pos.z, 2));
        var col = m.k === "e" ? TH.red : TH.gold;

        S.rect(224, y, 224, 14, TH.card);
        S.rect(224, y, 3, 14, col);
        S.text(String(i + 1), 233, y + 3, col, 0);
        S.text(trunc(m.n, 14), 246, y + 3, TH.text, 0);
        S.text(d.toFixed(1) + "m", 396, y + 3, d > ayar.rng + 3 ? TH.red : TH.dim, 1);
        S.button("mk:del:" + i, "\u2716", 402, y, 24, 14, "ghost", "Hedefi sil");
    }

    // eylemler
    S.button("ac:mark", "\u25ce \u0130\u015eARETLE", 224, 254, 106, 24, "secondary", "Bakt\u0131\u011f\u0131n yeri hedef ekle", !izin);
    S.button("ac:fire", "\u26a1 ATE\u015e!", 336, 254, 112, 24, "primary", mk.length ? "T\u00fcm hedeflere lazer yayl\u0131r" : "\u0130\u015faret yok: bakt\u0131\u011f\u0131n yere h\u0131zl\u0131 \u0131\u015f\u0131n", !izin);
    S.button("ac:quick", "H\u0131zl\u0131 I\u015f\u0131n (bakt\u0131\u011f\u0131n yer)", 224, 282, 160, 20, "ghost", "\u0130\u015faretlemeden tek \u0131\u015f\u0131n at", !izin);
    S.button("ac:clear", "Temizle", 390, 282, 58, 20, "ghost", "T\u00fcm i\u015faretleri sil", mk.length === 0);
}
```
