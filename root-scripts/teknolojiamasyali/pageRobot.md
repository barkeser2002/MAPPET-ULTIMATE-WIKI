# teknolojiamasyali.js — pageRobot() (satır 1481)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageRobot(ui, g, st)
{
    g.text("ROBOT AĞI", 100, 36, K_CYAN);
    g.text("EMİRLER", 218, 36, K_CYAN);

    var labels = listLabels(st.robots, function (r) { return r.name.substring(0, 11) + " #" + r.n + " " + modeName(r.mode) + (r.turbo ? " +" : ""); });

    st.rlabels = labels;

    var list = ui.stringList(labels.length > 0 ? labels : ["(robot yok)"]).id("rlist");

    pos(list, 100, 46, 112, 124);
    list.background(argb(120, 0, 0, 0));
    list.tooltip("Bir robot seç (emirler ona uygulanır)");

    var all = ui.toggle("Tüm ağa uygula", st.allBots).id("tg_all");

    pos(all, 100, 176, 112, 14);
    all.tooltip("Açıkken emirler tüm robotlara gider");

    mkBtn(ui, "Takip Et", "b_follow", 218, 46, 114, 18, 0x14a0c8, "Seni formasyonda takip eder");
    mkBtn(ui, "Saldır", "b_attack", 218, 68, 114, 18, 0xa01a3a, "Yakındaki düşmanlara saldırır");
    mkBtn(ui, "Pozisyon Tut", "b_hold", 218, 90, 114, 18, 0x0c6a8a, "Yerinde bekler, yakına gelene saldırır");
    mkBtn(ui, "Kapat", "b_off", 218, 112, 114, 18, 0x444444, "Yapay zekâyı kapatır");
    mkBtn(ui, "Yeniden Başlat", "b_restart", 218, 134, 114, 18, 0x1488aa, "Yapay zekâyı açar, takip moduna alır");
    mkBtn(ui, "Hızlandır (aç/kapat)", "b_turbo", 218, 156, 114, 18, 0xa01a6a, "Hız ve güç bonusu");
    mkBtn(ui, "Serbest Bırak", "b_release", 218, 178, 114, 18, 0x6a1a3a, "Robotun kontrolünü bırakır");

    mkBtn(ui, "SALDIRI EMRİ", "side_main", 10, 164, 80, 22, 0xa01a3a, "Tüm robotlar saldırıya geçer (Enter)");
    mkBtn(ui, "Hepsi Takip", "side_sec", 10, 190, 80, 16, 0x14a0c8, "Tüm robotlar seni takip eder");
}
```
