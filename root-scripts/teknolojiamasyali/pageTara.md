# teknolojiamasyali.js — pageTara() (satır 1413)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageTara(ui, g, st)
{
    g.text("TARAMA YARIÇAPI", 100, 36, K_CYAN);
    g.text("BULUNAN SİSTEMLER", 100, 68, K_CYAN);
    g.text("ERİŞİM İLERLEMESİ", 100, 168, K_CYAN);

    var scr = ui.trackpad(st.scr).id("scr").limit(4, SCAN_MAX, true);

    pos(scr, 100, 46, 112, 16);
    scr.tooltip("Tarama yarıçapı");

    mkBtn(ui, "AĞI TARA", "t_scan", 218, 46, 114, 16, 0x1488aa, "Cihazları ve robotları arar (R)");

    var labels = listLabels(st.found, foundLabel);

    st.flabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(henüz tarama yapılmadı)"]).id("flist");

    pos(list, 100, 78, 232, 86);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Ele geçirilecek sistemi seç");

    var track = ui.label(" ").id("htrack");

    pos(track, 100, 178, 232, 8);
    track.background(argb(170, 0, 0, 0));

    var fill = ui.label(" ").id("hfill");

    pos(fill, 101, 179, hackWidth(st), 6);
    fill.background(argb(255, 255, 60, 200));

    mkLabel(ui, hackText(st), "htxt", 100, 190, 232, 12, 0xa8f4ff);

    mkBtn(ui, "ELE GEÇİR", "side_main", 10, 164, 80, 22, 0x14a0c8, "Seçili sistemin erişimini kırar (Enter)");
    mkBtn(ui, "Erişimi İptal Et", "side_sec", 10, 190, 80, 16, 0x6a1a3a);
}
```
