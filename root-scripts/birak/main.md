# birak.js — main() (satır 11)

[← birak.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getSubject();
    if (!player || !player.isPlayer()) return;

    var msg = c.getValue("message");
    if (!msg) return;
    msg = String(msg).trim();
    if (msg === "") return;

    try { if (c.cancel) c.cancel(); } catch (e0) {}

    if (msg === ".bırak" || msg === ".birak") {
        mappet.set("koruma_aktif", false);

        var npcler = bulKorumaNpcleri(c, player);
        var sayac = 0;

        for (var i = 0; i < npcler.length; i++) {
            var e = npcler[i];
            try {
                e.setTarget(null);
                e.clearEntityPatrols();
                e.follow(KORUNAN_OYUNCU_ADI);
                sayac++;
            } catch (eF) {}
        }

        player.send("§a§l[Koruma] §r§a" + sayac + " NPC sald\u0131r\u0131y\u0131 b\u0131rakt\u0131 ve sizi takip ediyor.");
        return;
    }

    if (msg === ".koru") {
        mappet.set("koruma_aktif", true);
        player.send("§a§l[Koruma] §r§aKoruma modu tekrar AKT\u0130F.");
        return;
    }
}
```
