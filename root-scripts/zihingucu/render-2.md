# zihingucu.js — render() (satır 1765)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](render.md) · [sonraki](render-3.md)

```javascript
        btn(ui, "mz_reply", lastFrom.length > 0 ? "\u00a77Yan\u0131tla: \u00a7d" + lastFrom : "\u00a77Yan\u0131tla", 152, 196, 118, 18, 0x2a2540, lastFrom.length > 0);

        var hasBond = bondName(p).length > 0, pend = bondPending(p);

        btn(ui, "mz_bond", "\u00a76Ba\u011f Kur", 30, 218, 118, 18, 0x6a4a10, !hasBond);
        btn(ui, "mz_unbond", "\u00a77Ba\u011f\u0131 Kopar", 152, 218, 118, 18, 0x2a2540, hasBond);

        if (pend) btn(ui, "mz_accept", "\u00a76Ba\u011f \u0130ste\u011fini Kabul Et: \u00a7f" + pend.from, 30, 250, 240, 16, 0x6a4a10, true);
    }
    else if (tab === 2)
    {
        var on = shieldOn(p), m = smode(p);

        for (var k = 0; k < 3; k++)
        {
            btn(ui, "mz_mode" + k, (k === m ? "\u00a7b\u00a7l" : "\u00a77") + MODE_NAMES[k], 14 + k * 90, 130, 86, 18, k === m ? 0x1d5d7a : 0x1a1530);
        }

        btn(ui, "mz_raise", "\u00a7b\u00a7lKalkan\u0131 Y\u00fckselt", 14, 152, 134, 20, 0x1d5d7a, !on);
        btn(ui, "mz_lower", "\u00a77Kalkan\u0131 \u0130ndir", 152, 152, 134, 20, 0x2a2540, on);

        btn(ui, "mz_burst", "\u00a7dZihin Patlamas\u0131 \u00a78(-" + BURST_COST + ")", 14, 176, 134, 20, 0x5a2d91, true);
        btn(ui, "mz_scan", "\u00a7fZihnimi Tara \u00a78(-" + SCAN_COST + ")", 152, 176, 134, 20, 0x3a2470, true);

        TX(layer(ui, "mz_lbl"), "G\u00fcvenilir zihinler (kalkandan ge\u00e7er)", PW / 2, 199, 0xdddddd, 0.5, 0);

        plist(ui, "mz_list", names, sel, 30, 209, 240, 26);
        btn(ui, "mz_trust", "\u00a7dSe\u00e7ili \u2192 Ekle / \u00c7\u0131kar", 30, 239, 240, 16, 0x3a2470, true);
    }
    else
    {
        pad(ui, "mz_time", 30, 108, 240, 5, 60, pcfg(p, "time"), 1, true);
```
