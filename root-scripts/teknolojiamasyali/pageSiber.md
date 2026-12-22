# teknolojiamasyali.js — pageSiber() (satır 1513)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageSiber(ui, g, st)
{
    g.text("HEDEF", 100, 36, K_CYAN);
    g.text("EMP YARIÇAPI", 218, 36, K_CYAN);
    g.text("SÜRE (sn)", 218, 68, K_CYAN);

    var labels = listLabels(st.targets, function (t) { return (t.player ? "[Oy] " : "") + t.name.substring(0, 10) + " " + Math.round(t.d) + "m"; });

    st.tlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(hedef yok)"]).id("tlist");

    pos(list, 100, 46, 112, 110);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Bir hedef seç");

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 160, 112, 12, 0xa8f4ff);

    var emr = ui.trackpad(st.emr).id("emr").limit(3, 14, true);

    pos(emr, 218, 46, 114, 16);
    emr.tooltip("Sistem çöküşü yarıçapı");

    var emd = ui.trackpad(st.emd).id("emd").limit(3, 15, true);

    pos(emd, 218, 78, 114, 16);
    emd.tooltip("Etki süresi");

    mkBtn(ui, "Elektronik Parazit", "s_glitch", 218, 102, 114, 18, 0x0c6a8a, "Hedefin ekranı ve sesi bozulur (hasarsız)");
    mkBtn(ui, "Sahte Alarm", "s_alarm", 218, 124, 114, 18, 0xa01a3a, "Hedefe sahte güvenlik ihlali gönderir");
    mkBtn(ui, "SİSTEM ÇÖKÜŞÜ (EMP)", "s_emp", 218, 146, 114, 22, 0xa01a6a, "Ağdaki sistemleri kapatır, düşman robotları ve oyuncuları etkiler");

    mkBtn(ui, "ELEKTRONİK PARAZİT", "side_main", 10, 164, 80, 22, 0x0c6a8a, "Hedefe parazit uygular (Enter)");
    mkBtn(ui, "Listeyi Yenile", "refresh", 10, 190, 80, 16, 0x444444, "Yakındaki hedefleri yeniden tara");
}
```
