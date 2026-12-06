# codemanbilgisayar.js — giris() (satır 4534)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// player_login tetikleyicisi
function giris(c) {
    try {
        basla(c);
        var p = c.getSubject();
        if (!p) return;
        rehbereEkle(p);
        kutuHazirla(p);
        var n = okunmamisSay(p), h = 0;
        try { h = okunmamisHaber(p); } catch (eh) {}
        if (n > 0 || h > 0) {
            var ad = pName(p);
            c.scheduleScript(60, function (c2) {
                try {
                    basla(c2);
                    var pl = c2.getServer().getPlayer(ad);
                    if (!pl) return;
                    var parca = [];
                    if (n > 0) parca.push("§e" + n + " §fokunmamis posta");
                    if (h > 0) parca.push("§e" + h + " §fyeni haber");
                    pl.send("§b[AthenaOS] §f" + parca.join("§7, §f") + " seni bekliyor.");
                    aksiyonBar(pl, "§bAthenaOS §7- §f" + parca.join(", ").replace(/§./g, ""));
                    sesZorla(pl, "minecraft:block.note.chime", 0.35, 1.4);
                } catch (e2) {}
            });
        }
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] giris: " + e); } catch (e3) {}
    }
}
```
