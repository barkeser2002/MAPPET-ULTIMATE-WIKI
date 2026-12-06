# npcherobrinewhitegoku.js — startSquad() (satır 612)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](startSquad.md) · [sonraki](startSquad-3.md)

```javascript
                Number(target.getDimension()) !== squad.dim ||
                (!squad.playerTarget && gap(squad.anchor, position(target)) > CFG.takipMesafesi * CFG.takipMesafesi))) {
                squad.mode = "retreat";
                squad.target = "";
                squad.anchor = null;
                target = null;
                owner.sendActionBar("§eHedef kaybedildi. Birlik geri çekiliyor.");
            }

            var speed = CFG.hizlar[squad.speed];
            var any = false;
            var settled = true;

            for (var i = 0; i < squad.units.length; i++) {
                var unit = squad.units[i];
                if (!unit) continue;

                var npc = server.getEntity(unit.id);
                if (!npc) {
                    if (areaLoaded(world, unit.at)) {
                        unit.missing = (unit.missing || 0) + 1;
                        if (unit.missing >= 8) squad.units[i] = null;
                    }
                    if (squad.units[i]) any = true;
                    settled = false;
                    continue;
                }

                if (npc.getHp() <= 0) {
                    squad.units[i] = null;
                    continue;
                }

                if (squad.mode === "recall") {
                    npc.remove();
                    squad.units[i] = null;
                    continue;
                }

                any = true;
                lastUnits.push(unit.id);
                var current = position(npc);
                unit.at = blockPoint(current);
                unit.missing = 0;
                if (!sameWorld) {
                    haltSoldier(npc);
                    settled = false;
                    continue;
                }
```
