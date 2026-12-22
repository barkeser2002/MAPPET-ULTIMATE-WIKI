# denemeke.js — dodgeUygula() (satır 70)

[← denemeke.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dodgeUygula.md)

```javascript
    try {
        if (pSmoke !== null) world.spawnParticles(pSmoke, false, yeniX, yeniY + 1.0, yeniZ, 8, 0.2, 0.5, 0.2, 0.02);
    } catch (e7) {}

    var mesaj = (yon === 1)
        ? "\u00A7c\u00A7lMISS! \u00A7e[SA\u011EA TELEPORT]"
        : "\u00A7c\u00A7lMISS! \u00A7e[SOLA TELEPORT]";
    try { oyuncu.sendActionBar(mesaj); } catch (e8) { oyuncu.send(mesaj); }
}
```
