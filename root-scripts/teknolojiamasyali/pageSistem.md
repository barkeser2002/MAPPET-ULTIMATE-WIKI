# teknolojiamasyali.js — pageSistem() (satır 1452)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageSistem(ui, g, st)
{
    g.text("BAĞLI SİSTEMLER", 100, 36, K_CYAN);

    var labels = listLabels(st.nodes, function (n)
    {
        return n.name + "  " + n.x + "," + n.y + "," + n.z + "  " + (n.task ? (n.task.kind === "flick" ? "YÜKLÜ" : "DARBE") : (n.state ? "AÇIK" : "KAPALI"));
    });

    st.nlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(ağda sistem yok: Tarama sekmesinden ele geçir)"]).id("nlist");

    pos(list, 100, 46, 232, 100);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Kontrol edilecek sistemi seç");

    mkBtn(ui, "Aç / Kapat", "n_toggle", 100, 152, 74, 18, 0x14a0c8, "Seçili sistemi açar veya kapatır");
    mkBtn(ui, "Darbe", "n_pulse", 178, 152, 74, 18, 0x1488aa, "1 saniyelik güç darbesi");
    mkBtn(ui, "Aşırı Yükle", "n_overload", 256, 152, 76, 18, 0xa01a6a, "5 saniye boyunca hızla aç-kapat");
    mkBtn(ui, "Baktığımı Bağla", "n_look", 100, 174, 114, 18, 0x0c6a8a, "Baktığın cihazı doğrudan ele geçirmeyi başlat");
    mkBtn(ui, "Bağlantıyı Kes", "n_remove", 218, 174, 114, 18, 0x6a1a3a, "Seçili sistemi ağdan çıkarır");

    mkLabel(ui, "Uzaktan çalışır, yeter ki alan yüklü olsun.", "ninfo", 100, 198, 232, 10, 0x80b8c8);

    mkBtn(ui, "AÇ / KAPAT", "side_main", 10, 164, 80, 22, 0x14a0c8, "Seçili sistemi aç/kapat (Enter)");
    mkBtn(ui, "Hepsini Kapat", "side_sec", 10, 190, 80, 16, 0x6a1a3a, "Ağdaki tüm sistemlerin gücünü keser");
}
```
