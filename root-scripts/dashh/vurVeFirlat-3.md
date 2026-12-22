# dashh.js — vurVeFirlat() (satır 95)

[← dashh.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](vurVeFirlat-2.md)

```javascript
        // --- HASAR ALANLARDA "Bayiltma3" EVENT'INI TETIKLE ---
        try {
            var hedefIsim = hedef.getName();
            if (hedefIsim) {
                oyuncu.executeCommand("mp event trigger " + hedefIsim + " Bayiltma3");
            }
        } catch (eJ) {}
    }

    // Kucuk carpisma sesi/efekti (opsiyonel, gorsel geri bildirim)
    try {
        var pCrit = mappet.getParticleType("crit");
        if (pCrit !== null) {
            world.spawnParticles(pCrit, true, pos.x, pos.y + 1, pos.z, 10, 0.6, 0.3, 0.6, 0.3);
        }
    } catch (eI) {}
}
```
