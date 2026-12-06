# npcherobrinewhitegoku.js — spawnSquad() (satır 399)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](spawnSquad.md)

```javascript
            npc.setRotations(0, Number(p.getYaw()), Number(p.getYaw()));
        }

        data.units = created.map(function (npc, index) {
            return {id: String(npc.getUniqueId()), at: blockPoint(positions[index])};
        });
        data.dim = Number(p.getDimension());
        setOrder(p, data, "follow", null, "");
        p.sendActionBar("§aDört asker çağrıldı.");
    } catch (error) {
        for (var k = 0; k < created.length; k++) created[k].remove();
        data.units = [];
        p.send("§cBirlik çağrılamadı. " + error);
    }
}
```
