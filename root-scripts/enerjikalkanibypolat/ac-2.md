# enerjikalkanibypolat.js — ac() (satır 97)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ac.md) · [sonraki](ac-3.md)

```javascript
    player.send("§7[kalkan] zamanlanan script: " + ad);
    cmd(c, "tag " + id + " add " + etiket(id));

    // Zamanlama sorununu ayırt etmek için ilk tick'i hemen elle çalıştır
    try { _tick(c, player, true); }
    catch (e) { player.send("§c[kalkan] ilk tick hatası: " + e + " (satir " + e.lineNumber + ")"); }

    // Hata ayıklama: scheduleScript imzalarını göster
    try {
        var ms = c.getClass().getMethods();
        var sg = [];
        for (var q = 0; q < ms.length; q++) {
            if (/schedule/i.test("" + ms[q].getName())) {
                var ps = ms[q].getParameterTypes();
                var ad2 = [];
                for (var z = 0; z < ps.length; z++) ad2.push("" + ps[z].getSimpleName());
                sg.push(ms[q].getName() + "(" + ad2.join(",") + ")");
            }
        }
        player.send("§8[debug] " + sg.join("  "));
    } catch (e) {}

    var pos = player.getPosition();
    var sel = menzilSecici(pos);
    var satirlar = [
        jt([[BAR, "dark_gray"]]),
        jt([["[", "dark_gray"], ["▓▒░", "dark_green"], ["] ", "dark_gray"],
            ["ENERJİ KALKANI", "green", true], [" // ", "dark_gray"], ["AKTİF", "green", true]]),
        jt([["> ", "dark_gray"], [ISIM, "green", true], [", ", "gray"],
            ["Enerji Kalkanını ", "gray"], ["Aktifleştirdi", "green"], [".", "gray"]]),
        jt([["> ", "dark_gray"], ["Kalkan Kırılamaz", "dark_green", true], [" | ", "dark_gray"],
            ["İçine Girilemez", "dark_green", true]]),
        jt([[BAR, "dark_gray"]])
    ];
    for (var k = 0; k < satirlar.length; k++) cmd(c, "tellraw " + sel + " " + satirlar[k]);
```
