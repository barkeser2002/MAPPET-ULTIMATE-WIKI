# NPC.js — lineUpSoldiers() (satır 430)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](lineUpSoldiers.md)

```javascript
        var depthOffset = row * LINE_GAP;

        var tx = centerX + rightX * offset + fwdX * depthOffset;
        var tz = centerZ + rightZ * offset + fwdZ * depthOffset;

        var fy = findValidPosition(c.getWorld(), tx, pp.y, tz);
        
        soldier.setPosition(tx, fy, tz);
        
        var faceYaw = player.getYaw() + 180;
        if (faceYaw > 360) faceYaw -= 360;
        soldier.setRotations(0, faceYaw, faceYaw);
    }
}
```
