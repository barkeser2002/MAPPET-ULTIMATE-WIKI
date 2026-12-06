# npcherobrinewhitegoku.js — statsPanel() (satır 969)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function statsPanel(c, player, data, field) {
    var hp = field === "hp";
    var ui = mappet.createUI(c, "statsHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff18385d | 0, 0xff0a1323 | 0);
    g.rect(0, 0, 392, 2, 0xff64caff | 0);
    g.text("HEROBRINE / BİRLİK AYARLARI", 16, 15, 0xffeaf6ff | 0);
    textButton(ui, "stat_hp", "Can", 16, 40, 176, hp ? 0xff2c75a9 : 0xff213b60);
    textButton(ui, "stat_damage", "Hasar", 200, 40, 176, hp ? 0xff213b60 : 0xff2c75a9);
    g.rect(16, 74, 360, 135, 0xff142944 | 0);
    g.text(hp ? "MAKSİMUM CAN" : "VURUŞ HASARI", 25, 86, 0xff9cdaff | 0);
    g.text(squadStat(data, field) + " HP   /   " + (hp ? "1–200 HP" : "1–40 HP"),
        25, 108, 0xffffffff | 0);
    g.text(hp ? "Mevcut can yüzdesi korunur." : "Değer, bir sonraki vuruşta uygulanır.",
        25, 136, 0xffb4cbe5 | 0);

    var steps = [-10, -1, 1, 10];
    for (var i = 0; i < steps.length; i++) {
        var step = steps[i];
        textButton(ui, "adjust_" + field + "_" + i, (step > 0 ? "+" : "") + step,
            25 + i * 87, 172, 80, step > 0 ? 0xff285582 : 0xff213b60);
    }
    textButton(ui, "stats_back", "Komuta Dön", 254, 224, 122, 0xff285582);
    player.openUI(ui);
}
```
