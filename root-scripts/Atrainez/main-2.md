# Atrainez.js — main() (satır 1)

[← Atrainez.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        player.executeCommand(
            "execute " + myName +
            " ~ ~ ~ tellraw @a[r=30] {\"text\":\"§4§l[DEHŞET] §cA-Train §7hızıyla birini ezdi!\",\"bold\":true}"
        );

        // ==========================================
        // A-TRAIN MESAJI
        // ==========================================

        player.executeCommand(
            "tellraw " + myName +
            " {\"text\":\"§b§lA-TRAIN DASH: §e§lSPEED!\"}"
        );

        player.executeCommand(
            "title " + myName +
            " actionbar {\"text\":\"§b§lA-TRAIN DASH: §e§lSPEED!\"}"
        );

    } catch (err) {
        print("A-Train Script Hatasi: " + err);
    }

    return true;
}
```
