# evren.js — drawPanel() (satır 1389)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawPanel-2.md)

```javascript
function drawPanel(pen, c, p, nav, facs, map)
{
    var name = String(p.getName());
    var f = facOf(c, name);

    if (nav.sel < 0)
    {
        pen.card(PX, MY, PW2, 84, TH.violet);
        pen.text("B\u00f6lge se\u00e7", PX + 12, MY + 10, TH.text);
        pen.text("Haritadan bir karoya t\u0131kla", PX + 12, MY + 26, TH.dim);
        pen.text("ya da ok tu\u015flar\u0131n\u0131 kullan.", PX + 12, MY + 37, TH.dim);
        pen.text("\u2605 ba\u015fkent  \u2022  say\u0131: asker", PX + 12, MY + 54, TH.faint);
        pen.text("beyaz \u00e7ubuk: tahkimat", PX + 12, MY + 65, TH.faint);

        return;
    }

    var T = MD().tiles[nav.sel], tr = TERRAIN[T.t], E = map[nav.sel];
    var owner = E ? facs[E.o] : null;

    pen.card(PX, MY, PW2, 84, owner ? owner.col : tr.top);
    pen.text(SS + "l" + trunc(T.n, 24), PX + 12, MY + 7, TH.text);

    var pw = pen.pill(PX + 12, MY + 20, tr.name, tr.top);

    pen.text("(" + (T.x + 1) + ", " + (T.y + 1) + ")", PX + 18 + pw, MY + 22, TH.faint);

    if (!tr.land)
    {
        pen.text("Denize b\u00f6lge kurulamaz.", PX + 12, MY + 40, TH.dim);

        return;
    }

    if (!owner)
    {
        pen.text("Sahipsiz topraklar", PX + 12, MY + 38, TH.dim);
        pen.text("Gelir: +" + tr.inc + " GP/sa", PX + 12, MY + 52, TH.green);
        pen.text("Savunma \u00e7arpan\u0131: x" + tr.def, PX + 12, MY + 63, TH.dim);

        return;
    }

    var rel = f ? getRel(c, f.id, owner.id) : "neutral";

    pen.text(owner.em + " " + trunc(owner.n, 14), PX + 12, MY + 36, owner.col);
    relPill(pen, PX + PW2 - 8, MY + 35, rel);
```
