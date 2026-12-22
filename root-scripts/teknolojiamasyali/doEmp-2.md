# teknolojiamasyali.js — doEmp() (satır 1040)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doEmp.md)

```javascript
        pl.executeCommand("effect @s slowness 3 1 true");
        pl.executeCommand("effect @s mining_fatigue 4 1 true");
        pl.executeCommand('title @s actionbar {"text":"ELEKTROMANYETİK DARBE: sistemler devre dışı!","color":"aqua","bold":true}');
        hitPlayers++;
    }

    for (var q = 1; q <= 4; q++) ring(s, p.x, p.y + 0.15, p.z, q * R / 4, 10 + q * 5, q % 2 === 0 ? C_MAG : C_CYAN, q);

    ps(s, "entity.lightning.thunder", p.x, p.y, p.z, 0.8, 1.8);
    ps(s, "block.beacon.deactivate", p.x, p.y, p.z, 1.2, 1.0);

    return "Sistem çöküşü: " + offNodes + " sistem, " + lockedBots + " robot, " + hitPlayers + " kişi etkilendi.";
}
```
