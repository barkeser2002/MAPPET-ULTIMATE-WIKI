# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 4/14 · [önceki](main-3.md) · [sonraki](main-5.md)

```javascript
            // Jujutsu Craft mod native voice lines (Sorcery Fight compatibility)
            world.playSound("jujutsucraft:ao", bx, by, bz, 3.0, 1.0);
            world.playSound("jujutsucraft:aka", bx, by, bz, 3.0, 1.0);

            // Vanilla summon sounds (cosmic hum / spatial warping)
            world.playSound("minecraft:entity.elder_guardian.curse", bx, by, bz, 1.2, 0.5);
            world.playSound("minecraft:block.portal.trigger", bx, by, bz, 1.5, 0.7);
        }

        if (t >= chargeDuration) {
            // PATLAMA ANI
            player.sendTitleDurations(0, 25, 15);
            player.sendTitle("§5§lH O L L O W");
            player.sendSubtitle("§d§lP U R P L E");

            // Gojo Japanese Voice Launching lines (Auto-Installed Resource Pack)
            world.playSound("gojo:purple", bx, by, bz, 4.0, 1.0);
            world.playSound("gojo:murasaki", bx, by, bz, 4.0, 1.0);
            world.playSound("gojo:hollow_purple", bx, by, bz, 4.0, 1.0);

            // Jujutsu Craft mod native voice lines (Sorcery Fight compatibility)
            world.playSound("jujutsucraft:murasaki", bx, by, bz, 4.0, 1.0);
            world.playSound("jujutsucraft:gokujo_murasaki", bx, by, bz, 4.0, 1.0);

            world.playSound("minecraft:entity.lightning.thunder", bx, by, bz, VOL_IMPACT, 0.8);
            world.playSound("minecraft:entity.wither.spawn",            bx, by, bz, VOL_IMPACT, 0.5);
            world.playSound("minecraft:entity.enderdragon_fireball.explode", bx, by, bz, VOL_IMPACT, 0.6);
            world.playSound("minecraft:entity.enderdragon.growl", bx, by, bz, VOL_IMPACT, 0.55);
```
