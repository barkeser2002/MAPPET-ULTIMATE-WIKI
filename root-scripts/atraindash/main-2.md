# atraindash.js — main() (satır 1)

[← atraindash.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        for (var i = 0; i < entities.length; i++) {
            var target = entities[i];
            if (target && target.getUUID() !== player.getUUID()) {
                target.setMotion(motionX * 0.8, 0.8, motionZ * 0.8);
            }
        }

        // 3. KESİN ÇIKAN SOHBET VE EKRAN YAZISI (oyuncuadi)
        player.executeCommand("/tellraw @s {\"text\":\"§b§lA-TRAIN DASH: §e§lOYUNCU SPEED!\"}");
        player.executeCommand("/title @s actionbar {\"text\":\"§b§lA-TRAIN DASH: §e§lOYUNCU SPEED!\"}");

    } catch (err) {
        print("A-Train Script Hatasi: " + err);
    }

    return true;
}
```
