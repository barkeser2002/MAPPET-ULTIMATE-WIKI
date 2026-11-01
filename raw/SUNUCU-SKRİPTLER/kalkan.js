// =====================================================================
//  TOGGLE SHIELD
// =====================================================================

var EZOIC_NAME = "Ezoic";
var OMNI_NAME  = "NANO";
var SHIELD_DURATION = 999999;

// Entry
function main(c) {
    toggleShield(c);
}

function isEzoic(entity) {
    try { return entity.getName() === EZOIC_NAME; } catch (e) { return false; }
}

function isOMNI(entity) {
    try { return entity.getName() === OMNI_NAME; } catch (e) { return false; }
}

function isExcluded(entity) {
    return isEzoic(entity) || isOMNI(entity);
}

function toggleShield(c) {
    var p = c.getPlayer();
    if (!p) return;

    var st = p.getStates();

    // KAPAT
    if (st.getNumber("ezo_shield_toggle") === 1) {
        st.setNumber("ezo_shield_toggle", 0);
        st.setNumber("ezo_shield", 0);

        var pos = p.getPosition();
        var w = c.getWorld();

        w.playSound("minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 2.0, 1.0);

        p.sendTitleDurations(0, 20, 5);
        p.sendTitle("§c§lKALKAN KAPANDI");

        return;
    }

    // AÇ
    st.setNumber("ezo_shield_toggle", 1);
    st.setNumber("ezo_shield", 1);

    var w = c.getWorld();
    var pos = p.getPosition();

    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 3.0, 1.4);
    w.playSound("minecraft:item.shield.block", pos.x, pos.y, pos.z, 3.0, 0.6);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 2.0, 1.0);

    p.sendTitleDurations(0, 40, 10);
    p.sendTitle("§a§l⛨ KALKAN AKTİF ⛨");

    var t = 0;

    function shieldLoop(ctx) {
        var pp = ctx.getPlayer();
        if (!pp) return;

        var s2 = pp.getStates();

        if (s2.getNumber("ezo_shield_toggle") !== 1) {
            s2.setNumber("ezo_shield", 0);
            return;
        }

        var ww = ctx.getWorld();
        var ppos = pp.getPosition();

        var cx = ppos.x;
        var cy = ppos.y + 1;
        var cz = ppos.z;

        var ents = ww.getEntities(cx, cy, cz, 4.0);

        for (var ei = 0; ei < ents.size(); ei++) {
            var e = ents.get(ei);

            if (e.isSame(pp) || isExcluded(e)) continue;

            var epos = e.getPosition();

            var dx = epos.x - cx;
            var dy = epos.y - cy;
            var dz = epos.z - cz;

            var dist = Math.sqrt(dx*dx + dz*dz);

            if (e.isLivingBase()) {
                if (dist > 0.01 && dist < 3.0) {
                    e.addMotion((dx / dist) * 1.4, 0.35, (dz / dist) * 1.4);
                }
            } else {
                var em = null;

                try {
                    em = e.getMotion();
                } catch (err) {}

                if (em && (em.x !== 0 || em.y !== 0 || em.z !== 0)) {

                    var toMeX = cx - epos.x;
                    var toMeY = cy - epos.y;
                    var toMeZ = cz - epos.z;

                    var dot =
                        em.x * toMeX +
                        em.y * toMeY +
                        em.z * toMeZ;

                    if (dot > 0.05) {
                        try {
                            e.setMotion(
                                -em.x * 1.8,
                                -em.y * 1.8 + 0.2,
                                -em.z * 1.8
                            );

                            ww.playSound(
                                "minecraft:block.glass.break",
                                epos.x,
                                epos.y,
                                epos.z,
                                1.0,
                                1.7
                            );

                        } catch (e2) {}
                    }
                }
            }
        }

        if (t % 12 === 0) {
            ww.playSound(
                "minecraft:block.beacon.ambient",
                cx,
                cy,
                cz,
                0.8,
                1.5
            );
        }

        t++;

        ctx.scheduleScript(1, shieldLoop);
    }

    c.scheduleScript(1, shieldLoop);
}