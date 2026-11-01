# TP.js — tpHandler() (satır 114)

[← TP.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tpHandler-2.md)

```javascript
function tpHandler(c) {
    var p   = c.getSubject();
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    var data = ctx.getData();
    var states = p.getStates();

    if (last === "close") {
        p.closeUI();
        return;
    }

    // Geçmiş butonu
    if (last && last.indexOf("hist_") === 0) {
        var idx = parseInt(last.substring(5));
        var hist = parseHistory(states.getString(HISTORY_KEY));
        if (hist[idx]) {
            data.setString("isim", hist[idx]);
            p.send("§b[Athena] §f" + hist[idx] + " §7yazıldı, TP OL'a bas.");
        }
        return;
    }

    // /back
    if (last === "backbtn") {
        var raw = states.getString(LASTPOS_KEY);
        if (!raw || raw.length === 0) {
            p.send("§c[Athena] §fGeri dönülecek bir konum yok.");
            playSound(p, "minecraft:note.bass");
            return;
        }
        var parts = ("" + raw).split(",");
        var x = parseFloat(parts[0]), y = parseFloat(parts[1]), z = parseFloat(parts[2]);
        savePos(p); // şimdiki konumu da kaydet (toggle gibi)
        p.closeUI();
        c.executeCommand("/tp " + p.getName() + " " + x + " " + y + " " + z);
        p.send("§e[Athena] §fÖnceki konumuna ışınlandın.");
        playSound(p, "minecraft:mob.endermen.portal");
        return;
    }

    // TP
    if (last === "tpbtn") {
        var name = ("" + data.getString("isim")).trim();

        if (!name || name.length === 0) {
            p.send("§c[Athena] §fLütfen bir oyuncu adı gir.");
            playSound(p, "minecraft:note.bass");
            return;
        }
```
