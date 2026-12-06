# npcherobrinewhitegoku.js — startSquad() (satır 612)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](startSquad-3.md)

```javascript
            } else if (settled && squad.mode === "retreat") {
                squad.mode = "follow";
            }

            if (JSON.stringify(squad) !== original) saveSquad(owner, squad);
            if (frame % 2 === 0 || !any) updateSquadUI(server, owner, squad);
            if (any) event.scheduleScript(CFG.tik, tick);
            else mappet.set(key, false);
        } catch (error) {
            mappet.set(key, false);
            owner.send("§cBirlik döngüsü durdu. " + error);
        }
    }

    c.scheduleScript(CFG.tik, tick);
}
```
