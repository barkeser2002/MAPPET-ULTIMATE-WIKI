# gojo_skills.js — main() (satır 54)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    var infOn = p.getStates().getNumber("gojo_infinity") > 0;

    // İkinci argüman = aynı script içindeki handler fonksiyonun adı
    var ui = mappet.createUI(c, "menuHandler").background();

    // --- Başlık ---
    ui.label("§b§l⟦ GOJO SATORU ⟧")
        .rx(0.5).y(26).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x66ddff);
    ui.label("§7Limitless  •  §3Cursed Technique")
        .rx(0.5).y(42).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x55aacc);

    // --- Skill butonları (dikey dizilim) ---
    var bw = 230, bh = 26, gap = 8, top = 70;

    var bBlue = ui.button("§9§lBLUE  §7›  Cursed Technique: Lapse").id("blue");
    bBlue.rx(0.5).y(top).wh(bw, bh).anchorX(0.5).background(0x14143a);
    bBlue.tooltip("§9§lCursed Technique: Lapse\n§7Düşmanları içine çeker ve ezer.\n§8Cooldown: 5s");

    var bRed = ui.button("§c§lRED  §7›  Reversal: Red").id("red");
    bRed.rx(0.5).y(top + (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x3a1414);
    bRed.tooltip("§c§lReversal: Red\n§7Ters kuvvetle herkesi geriye savurur.\n§8Cooldown: 5s");

    var bPur = ui.button("§5§lHOLLOW PURPLE  §7›  Imaginary").id("purple");
    bPur.rx(0.5).y(top + 2 * (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x2a1440);
    bPur.tooltip("§5§lImaginary Technique: Hollow Purple\n§7Her şeyi yok eden yıkım ışını.\n§8Cooldown: 20s");

    var bDom = ui.button("§8§lDOMAIN  §7›  Muryōku Kūsho").id("domain");
    bDom.rx(0.5).y(top + 3 * (bh + gap)).wh(bw, bh).anchorX(0.5).background(0x101022);
```
