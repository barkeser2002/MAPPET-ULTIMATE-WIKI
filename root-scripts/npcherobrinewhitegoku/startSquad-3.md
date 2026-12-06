# npcherobrinewhitegoku.js — startSquad() (satır 612)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](startSquad-2.md) · [sonraki](startSquad-4.md)

```javascript
                syncSoldierHp(npc, squadStat(squad, "hp"));
                if (squad.mode === "hold") {
                    haltSoldier(npc);
                    continue;
                }
                if (!npc.isAIEnabled()) npc.setAIEnabled(true);

                var base = squad.anchor || at;
                var pursuing = target;
                if (squad.mode === "guard") pursuing = findGuardTarget(world, npc, base, squad);

                if (pursuing) {
                    fightUnit(world, npc, pursuing, unit, now, speed, squadStat(squad, "damage"), recentHits);
                    settled = false;
                    continue;
                }

                var following = squad.mode === "follow" || squad.mode === "retreat";
                var desired = formation(base, yaw, i, following);
                if (gap(current, desired) > 4 && gap(current, base) > 4) settled = false;
                moveUnit(world, npc, desired, base, squad.mode === "retreat" ? speed * 1.12 : speed);
            }

            if (!any) {
                squad.units = [];
                squad.mode = "follow";
                squad.pick = "";
                squad.anchor = null;
                squad.target = "";
            } else if (settled && squad.mode === "move") {
                squad.mode = "guard";
                owner.sendActionBar("§aBirlik ulaştı. Mevziyi koruyor.");
            } else if (settled && squad.mode === "patrol" && squad.route) {
                squad.routeIndex = 1 - squad.routeIndex;
                squad.anchor = squad.route[squad.routeIndex];
            } else if (settled && squad.mode === "rally") {
                squad.mode = "hold";
                owner.sendActionBar("§aBirlik toplandı ve konumunu tutuyor.");
```
