# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](GUC_UYGULAMA-4.md) · [sonraki](GUC_UYGULAMA-6.md)

```javascript
    // 11 - Super Guc (maksimum darbe + ziplama)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 5 2 3 true");
            p.executeCommand("effect @s 8 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 12 - Enerji Patlamasi (ani cevresel patlama)
    {
        ani: true,
        basla: function(p) {
            var konum = p.getPosition();

            p.executeCommand(
                "particle minecraft:explosion_huge " +
                konum.x.toFixed(2) + " " + (konum.y + 1).toFixed(2) + " " + konum.z.toFixed(2) +
                " 0 0 0 0 1"
            );
            p.executeCommand("playsound minecraft:entity.generic.explode @s ~ ~ ~ 1 1");

            var yakinlar = civardakiler(p, 6);
            for (var i = 0; i < yakinlar.length; i++) {
                var hp = yakinlar[i].getPosition();
                var dx = hp.x - konum.x;
                var dz = hp.z - konum.z;
                var uzaklik = Math.sqrt(dx * dx + dz * dz);

                if (uzaklik < 0.01) uzaklik = 0.01;

                yakinlar[i].executeCommand("effect @s 7 1 1 true");
                yakinlar[i].addMotion((dx / uzaklik) * 0.8, 0.5, (dz / uzaklik) * 0.8);
            }
        }
    },

    // 13 - Uzay Ortami (hafif sizma + gece gorusu + ates direnci)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 16 2 0 true");
            p.executeCommand("effect @s 12 2 0 true");
            p.addMotion(0, 0.04, 0);
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },
```
