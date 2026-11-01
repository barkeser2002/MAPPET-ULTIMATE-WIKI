# spectator-auto20s.js — beginEffect() (satır 151)

[← spectator-auto20s.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](beginEffect-2.md)

```javascript
            ? "§c§l" + remaining + " §7sn"
            : "§f§l" + remaining + " §7sn";

        try       { pp.sendStatusMessage(barText, true); }
        catch (e) { try { pp.sendActionBar(barText); } catch (e2) {} }

        // Son 5 saniyede ses — sadece bu oyuncuya
        if (remaining <= 5) {
            pp.playStaticSound("minecraft:block.note.bass", 1.5, 0.8);
        }

        remaining--;
        ctx.scheduleScript(20, tick);
    }
    c.scheduleScript(20, tick);
}
```
