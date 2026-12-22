# simbiyotkubbe.js — show() (satır 1045)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](show-2.md) · [sonraki](show-4.md)

```javascript
    var satir = [
        ["S\u00fcre", sure, TH.text],
        ["S\u0131cakl\u0131k", faz === 0 ? "20\u00b0C" : sicaklik(gecen) + "\u00b0C", faz === 0 ? TH.green : TH.cyan],
        ["Etkilenen oyuncu", String(num(st, "kb.etk", 0)), TH.text],
        ["Toplam hasar", Math.floor(num(st, "kb.hasar", 0)) + " HP", TH.red],
        ["A\u00e7an", faz === 0 ? "\u2014" : trunc(str(st, "kb.owner"), 14), TH.violet]
    ];

    for (var i = 0; i < satir.length; i++)
    {
        S.text(satir[i][0], 250, 68 + i * 12, TH.dim, 0);
        S.text(satir[i][1], 438, 68 + i * 12, satir[i][2], 1);
    }

    // --- sa\u011f: ayarlar
    S.card(238, 142, 210, 142, TH.violet);

    var kilit = !izin;

    S.text(SS + "lKaranl\u0131k", 250, 150, TH.text);
    S.chips("set:dark", [{ v: 1, label: "Kasvet" }, { v: 2, label: "Gece" }, { v: 3, label: "Mutlak" }], 250, 162, 186, 3, ayar.dark, kilit);

    S.text(SS + "lSo\u011fuk \u015fiddeti", 250, 186, TH.text);
    S.chips("set:cold", [{ v: 1, label: "Hafif" }, { v: 2, label: "Orta" }, { v: 3, label: "A\u011f\u0131r" }, { v: 4, label: "\u015eiddetli" }], 250, 198, 186, 3, ayar.cold, kilit);

    S.text(SS + "lS\u00fcre", 250, 222, TH.text);
    S.chips("set:sure", [{ v: 0, label: "S\u0131n\u0131rs\u0131z" }, { v: 5, label: "5 dk" }, { v: 10, label: "10 dk" }, { v: 30, label: "30 dk" }], 250, 234, 186, 3, ayar.sure, kilit);

    S.text(SS + "lEfekt", 250, 258, TH.text);
    S.chips("set:fx", [{ v: 1, label: "D\u00fc\u015f\u00fck" }, { v: 2, label: "Orta" }, { v: 3, label: "Y\u00fcksek" }], 288, 254, 100, 2, ayar.fx, kilit);
```
