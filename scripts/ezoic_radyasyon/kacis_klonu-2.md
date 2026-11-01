# ezoic_radyasyon.js — kacis_klonu() (satır 328)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kacis_klonu.md)

```javascript
        if (state && state.getBlockId() !== "minecraft:air") {
            foundY = checkY + 1;
            break;
        }
    }
    
    player.setPosition(newX, foundY, newZ);
    player.executeCommand("/effect @s resistance 3 5 true");
    world.spawnParticles("portal", false, newX, foundY+1, newZ, 50, 0.5, 1, 0.5, 0.1);
    
    player.send("§aTüm lanetlerini ve olayları bir klona bırakıp kaçtın!");
}
```
