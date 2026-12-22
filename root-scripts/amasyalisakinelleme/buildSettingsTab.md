# amasyalisakinelleme.js — buildSettingsTab() (satır 248)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildSettingsTab(ui, p) {
    var S = ownerSettings(p);

    lbl(ui, "§7Bakış menzili (blok)", 0, -52, 280, 12, 0x9FB4C7);

    var tp = ui.trackpad(S.range);
    tp.id("tpRange");
    place(tp, 0, -34, 240, 20);
    tp.limit(5, 50, true);
    tp.tooltip("Ne kadar uzağa bakınca etki etsin");

    var t1 = ui.toggle("Nişan yardımı (yakın canlıyı yakala)", S.assist === 1);
    t1.id("tgAssist");
    place(t1, 0, -6, 240, 18);

    var t2 = ui.toggle("Sarı bakış ışını", S.beam === 1);
    t2.id("tgBeam");
    place(t2, 0, 16, 240, 18);

    var t3 = ui.toggle("Ses ve parçacık efektleri", S.fx === 1);
    t3.id("tgFx");
    place(t3, 0, 38, 240, 18);

    var t4 = ui.toggle("Gözlerde sarı parıltı", S.eyes === 1);
    t4.id("tgEyes");
    place(t4, 0, 60, 240, 18);

    lbl(ui, "§8Ayarlar sadece senin gücünü etkiler", 0, 90, 280, 12);
}
```
