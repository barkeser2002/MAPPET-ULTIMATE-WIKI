# evren.js — drawPanel() (satır 1389)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawPanel.md)

```javascript
    pen.text("Asker", PX + 12, MY + 51, TH.dim);
    pen.bar(PX + 52, MY + 50, 90, 9, E.tr / CFG.MAX_TROOPS, TH.orange);
    pen.text(String(E.tr), PX + 148, MY + 51, TH.text);

    pen.text("Tahkimat", PX + 12, MY + 65, TH.dim);

    for (var k = 0; k < 3; k++) pen.rect(PX + 60 + k * 14, MY + 65, 11, 7, k < E.fo ? TH.gold : 0x0b0f1d);

    var inc = tr.inc + (E.cp ? 10 : 0) + E.fo * 2;

    pen.text("+" + inc + "/sa", PX + PW2 - 8, MY + 65, TH.green, 1);

    if (E.cp) pen.text("\u2605 BA\u015eKENT", PX + PW2 - 8, MY + 8, TH.gold, 1);
}
```
