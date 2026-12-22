# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](GUC_UYGULAMA-2.md) · [sonraki](GUC_UYGULAMA-4.md)

```javascript
            for (var d = 1; d <= menzil; d++) {
                var px = gozX + bakis.x * d;
                var py = gozY + bakis.y * d;
                var pz = gozZ + bakis.z * d;

                p.executeCommand(
                    "particle minecraft:dragon_breath " +
                    px.toFixed(2) + " " + py.toFixed(2) + " " + pz.toFixed(2) +
                    " 0 0 0 0 1"
                );

                if (!vuruldu) {
                    for (var k = 0; k < civar.length; k++) {
                        var hp = civar[k].getPosition();
                        var fark = Math.sqrt(
                            Math.pow(hp.x - px, 2) +
                            Math.pow((hp.y + 1) - py, 2) +
                            Math.pow(hp.z - pz, 2)
                        );

                        if (fark < 1.2) {
                            vuruldu = civar[k];
                            break;
                        }
                    }
                }
            }

            if (vuruldu) {
                vuruldu.executeCommand("effect @s 7 1 1 true");
                vuruldu.addMotion(bakis.x * 0.4, 0.2, bakis.z * 0.4);
                p.playSound("neutral", "minecraft:entity.generic.burn", gozX, gozY, gozZ, 1, 1.4);
            }
        },
        aralik: 4
    },
```
