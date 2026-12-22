# athenaarena.js — drawFighter() (satır 1175)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawFighter(g, F, x, y, active, mine)
{
    var w = 240, h = 80;

    g.rect(x, y, w, h, C(0xb0, 0x1c1218));

    if (active)
    {
        g.rect(x, y, w, 2, C(0xff, 0xffc857));
        g.rect(x, y + h - 2, w, 2, C(0xff, 0xffc857));
        g.rect(x, y, 2, h, C(0xff, 0xffc857));
        g.rect(x + w - 2, y, 2, h, C(0xff, 0xffc857));
    }
    else g.rect(x, y, w, 1, C(0x40, 0xffffff));

    g.text(clip(F.cn, 22) + (mine ? "  (sen)" : ""), x + 8, y + 6, 0xffffff);
    g.text(clip(F.lg, 16) + "  \u2022  Sv." + F.lv + "  \u2022  G\u00fc\u00e7 " + F.tier + "/5", x + 8, y + 17, 0xffc857);

    var hp = clamp(F.hp / F.mhp, 0, 1);

    g.rect(x + 8, y + 31, 224, 10, C(0xa0, 0x000000));
    g.rect(x + 8, y + 31, Math.round(224 * hp), 10, C(0xff, hpColor(hp)));
    g.text("HP " + F.hp + " / " + F.mhp, x + 120, y + 32, 0xffffff, 0.5, 0);

    var en = clamp(F.en / 100, 0, 1);

    g.rect(x + 8, y + 45, 224, 6, C(0xa0, 0x000000));
    g.rect(x + 8, y + 45, Math.round(224 * en), 6, C(0xff, 0x29b6f6));

    var st = [];

    st.push("Enerji " + F.en);

    if (F.df) st.push("KORUMA");
    if (F.fo) st.push("ODAK");
    if (F.sp > 0) st.push("\u00d6zel: " + F.sp + " tur");

    g.text(st.join("  \u2022  "), x + 8, y + 56, 0x90a4ae);
    g.text("G\u00fc\u00e7 " + F.atk + "  Sav " + F.def + "  H\u0131z " + F.spd, x + 8, y + 67, 0x6d7a88);
}
```
