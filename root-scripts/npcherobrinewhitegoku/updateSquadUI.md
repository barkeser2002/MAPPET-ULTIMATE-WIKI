# npcherobrinewhitegoku.js — updateSquadUI() (satır 145)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function updateSquadUI(server, player, data) {
    var ui = player.getUIContext();
    if (!ui || ui.isClosed() || !ui.get("squad_order")) return;

    var status = data.units.length ? MODES[data.mode] : "Birlik hazır. Çağırmak için düğmeye bas.";
    if (data.units.length && Number(player.getDimension()) !== data.dim) {
        status = "Birlik başka boyutta. Kurulduğu boyuta dön.";
    }

    if (data.mode === "attack" && data.target) {
        var target = server.getEntity(data.target);
        if (target) status += "  ›  " + String(target.getName()).substring(0, 26);
    }

    ui.get("squad_order").label(status);
    ui.get("squad_speed").label("§dHız §f" + SPEED_NAMES[data.speed]);

    for (var i = 0; i < 4; i++) {
        var unit = data.units[i];
        var npc = unit ? server.getEntity(unit.id) : null;
        var line = unit ? "§7Bölge yüklü değil" : "§7—";

        if (npc) {
            var hp = Math.max(0, Number(npc.getHp()));
            var max = Math.max(1, Number(npc.getMaxHp()));
            var bars = Math.min(8, Math.ceil(hp / max * 8));
            line = (hp / max < 0.35 ? "§c" : "§a") +
                new Array(bars + 1).join("|") + "§8" +
                new Array(9 - bars).join("|") + " §f" + Math.ceil(hp) + "/" + Math.ceil(max);
        }

        ui.get("squad_hp_" + i).label(line);
    }

    ui.sendToPlayer();
}
```
