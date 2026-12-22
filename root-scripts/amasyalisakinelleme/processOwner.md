# amasyalisakinelleme.js — processOwner() (satır 606)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function processOwner(c, p, now) {
    var name = p.getName();
    var server = c.getServer();
    var S = ownerSettings(p);
    var targets = getTargets(c, name);
    var changed = false;
    var fx = CFG.EFFECTS && S.fx === 1;

    // 1) Yeni hedef
    if (targets.length < CFG.MAX_TARGETS) {
        var t = findGazeTarget(p, S, now);

        if (t !== null) {
            var uid = String(t.getUniqueId());

            if (targets.indexOf(uid) < 0) {
                freezeEntity(c, p, t, fx);
                targets.push(uid);
                changed = true;
            }
        }
    }

    // 2) Gözlerde parıltı
    if (fx && S.eyes === 1 && due("ye_tm_eye_" + name, 160, now)) {
        eyeParticles(p);
    }

    // 3) Hedefleri zorla
    var doEnforce = due("ye_tm_enf_" + name, CFG.ENFORCE_MS, now);
    var doAura = due("ye_tm_aura_" + name, 500, now);
    var alive = [];

    for (var i = 0; i < targets.length; i++) {
        var id = targets[i];

        if (!server.entityExists(id)) {
            changed = true;
            continue;
        }

        var e = server.getEntity(id);

        if (e === null || e === undefined || !e.isLivingBase() || e.getHp() <= 0) {
            changed = true;

            try {
                if (e !== null && e !== undefined) {
                    releaseEntity(c, e, false);
                }
            } catch (rx) {
            }
            continue;
        }

        alive.push(id);

        if (doEnforce) {
            enforce(c, e);
        }

        if (doAura && fx) {
            auraParticles(e);

            if (S.beam === 1) {
                beamParticles(p, e);
            }
        }
    }

    if (changed) {
        setTargets(c, name, alive);
    }
}
```
