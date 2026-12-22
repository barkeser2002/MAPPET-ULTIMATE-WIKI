# evren.js — noFactionView() (satır 1774)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](noFactionView-2.md)

```javascript
function noFactionView(S, c, p, nav)
{
    var facs = facList(c), map = mapState(c), i, k;
    var taken = {};

    for (i = 0; i < facs.length; i++) taken[facs[i].col] = true;

    var colI = nav.d.col === undefined ? -1 : Number(nav.d.col);
    var emI = nav.d.em === undefined ? 0 : Number(nav.d.em);

    // --- sol: birlik kur
    S.card(LX, CY + 2, LW, 222, TH.gold);
    S.text(SS + "lB\u0130RL\u0130K KUR", LX + 12, CY + 9, TH.gold);
    S.field("in.name", "Birlik ad\u0131 (3-16 karakter)", 16, LX + 12, CY + 24, LW - 24);

    S.text("Renk", LX + 12, CY + 58, TH.dim);

    for (i = 0; i < COLORS.length; i++)
    {
        var cx = LX + 12 + (i % 6) * 38, cy = CY + 70 + Math.floor(i / 6) * 20;
        var used = !!taken[COLORS[i]];

        S.rect(cx - 1, cy - 1, 36, 18, colI === i ? 0xffffff : TH.border);
        S.rect(cx, cy, 34, 16, COLORS[i], used ? 0x30 : 0xff);

        if (used) S.text("\u2716", cx + 17, cy + 4, TH.faint, 0.5);
        else S.click("sel:col:" + i, cx, cy, 34, 16, "Bu rengi se\u00e7");
    }

    S.text("Amblem", LX + 12, CY + 116, TH.dim);

    for (i = 0; i < EMBLEMS.length; i++)
    {
        var ex = LX + 12 + (i % 6) * 38, ey = CY + 128 + Math.floor(i / 6) * 20;
        var on = emI === i;

        S.rect(ex - 1, ey - 1, 36, 18, on ? TH.gold : TH.border);
        S.grad(ex, ey, 34, 16, on ? 0x4a3a12 : TH.card2, on ? 0x2a2108 : TH.card);
        S.text(EMBLEMS[i], ex + 17, ey + 4, on ? TH.gold : TH.dim, 0.5);
        S.click("sel:em:" + i, ex, ey, 34, 16, "Bu amblemi se\u00e7");
    }

    var pn = clean(nav.d["in.name"], 16);
    var pc = colI >= 0 ? COLORS[colI] : TH.faint;
```
