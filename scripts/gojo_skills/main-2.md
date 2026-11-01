# gojo_skills.js — main() (satır 54)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    bDom.tooltip("§8§lDomain Expansion: Unlimited Void\n§d§l無量空処\n§7Sonsuz bilgiyle hedefleri dondurur.\n§8Cooldown: 60s");

    var bInf = ui.button(infinityLabel(infOn)).id("infinity");
    bInf.rx(0.5).y(top + 4 * (bh + gap)).wh(bw, bh).anchorX(0.5)
        .background(infOn ? 0x115522 : 0x333333);
    bInf.tooltip("§f§lInfinity\n§7Tüm hasarı reddeden mutlak sınırı aç/kapat.");

    // --- Kapat butonu (sağ üst) ---
    var close = ui.icon("close").id("close");
    close.rx(1, -26).y(6).wh(20, 20);

    p.openUI(ui);
}
```
