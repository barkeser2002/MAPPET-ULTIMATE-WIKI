# athenaarena.js — page_dice() (satır 1709)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_dice-2.md)

```javascript
function page_dice(X, col)
{
    var st = X.st;
    var f = fighterOf(st, X.uid, X.name);
    var attr = flt(X, "dattr", "str");
    var rad = flt(X, "drad", "30");
    var i;

    head(col, "RP Zar\u0131");
    line(col, "Eylemin sonucunu adil bir zarla belirle. Sonu\u00e7 yak\u0131ndaki oyunculara duyurulur ve kaydedilir.", 0x78909c, 11);

    var items = [];

    for (i = 0; i < ATTR.length; i++)
    {
        var m = attrMod(f, ATTR[i][0]);

        items.push([ATTR[i][1], (m >= 0 ? "+" : "") + m, 0xffc857]);
    }

    stats(col, items);

    line(col, "\u00d6zellik", 0x90a4ae);
    chips(col, X, "dattr", ATTR, attr);
    line(col, "Duyuru mesafesi", 0x90a4ae);
    chips(col, X, "drad", [["0", "Sadece ben"], ["15", "Yak\u0131n (15)"], ["30", "Orta (30)"], ["50", "Geni\u015f (50)"]], rad);
    slider(col, X, "n_ddc", "Hedef zar (0 = yok)", 0, 30, 0);
    slider(col, X, "n_dx", "Ekstra bonus", -5, 5, 0);
    line(col, "Ne denedi\u011fini yaz (iste\u011fe ba\u011fl\u0131)", 0x90a4ae);
    input(col, X, "dnote", "\u00d6rn: duvar\u0131 t\u0131rman\u0131yorum", 60);

    var b = col.row(3);

    b.getCurrent().h(20);
    btn(b, "Zar At", "dc.roll", BTN.blue, 0, 20);

    var l = X.v.last;

    if (l)
    {
        var cols = {0: 0x4fc3f7, 1: 0x69f0ae, 2: 0xff8a80, 3: 0xffd740, 4: 0xff5252};

        head(col, "Son Zar");
        card(col, [
            [ATTRN[l.attr] + ":  zar " + l.roll + (l.mod ? "  +" + l.mod : "") + (l.extra ? (l.extra > 0 ? "  +" : "  ") + l.extra : "") + "  =  " + l.total + (l.dc ? "   (hedef " + l.dc + ")" : ""), 0xffffff],
            [l.text || "Hedef belirtilmedi", cols[l.code]]
        ], C(0x66, 0x14202c));
    }
```
