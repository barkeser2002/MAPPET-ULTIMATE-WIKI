// Alan Dondurma - Mappet 1.12.2 / Nashorn
// 20 blok içindeki herkesi (OyuncuAdi hariç) 10 saniye yerinde ve kafası sabit dondurur

var RADIUS = 20;
var DURATION = 10;           // saniye
var AFFECT_CASTER = false;
var IMMUNE = ["oyuncuadi"];

function isImmune(name) {
    return IMMUNE.indexOf(String(name).toLowerCase()) !== -1;
}

function main(c) {
    var caster = c.getSubject();
    if (!caster || !caster.isPlayer()) return;

    var cp = caster.getPosition();
    var all = c.getServer().getAllPlayers();

    for (var i = 0; i < all.length; i++) {
        var target = all[i];
        var name = target.getName();

        if (isImmune(name)) continue;
        if (!AFFECT_CASTER && name === caster.getName()) continue;

        var tp = target.getPosition();
        var dx = tp.x - cp.x, dy = tp.y - cp.y, dz = tp.z - cp.z;

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= RADIUS) {
            target.lockPosition(tp.x, tp.y, tp.z);
            target.lockRotation(target.getYaw(), target.getPitch());   // kafa kilidi
            target.getStates().setString("alan_freeze", "1");
        }
    }

    c.scheduleScript(DURATION * 20, function (ctx) {
        unfreeze(ctx);
    });
}

function unfreeze(c) {
    var all = c.getServer().getAllPlayers();
    for (var i = 0; i < all.length; i++) {
        var p = all[i];
        if (p.getStates().getString("alan_freeze") === "1") {
            p.unlockPosition();
            p.unlockRotation();   // kafa kilidini de aç
            p.getStates().setString("alan_freeze", "0");
        }
    }
}