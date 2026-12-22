# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](GUC_UYGULAMA-3.md) · [sonraki](GUC_UYGULAMA-5.md)

```javascript
    // 8 - Demir Dayaniklilik (can artisi + direnc + ates direnci)
    {
        basla: function(p) {
            p.setMaxHp(40);
        },
        tikla: function(p) {
            p.executeCommand("effect @s 11 2 1 true");
            p.executeCommand("effect @s 12 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
            p.setMaxHp(20);
        },
        aralik: 20
    },

    // 9 - Guclu Rakipler (yakindaki canli sayisina gore guc seviyesi)
    {
        tikla: function(p) {
            var yakinlar = civardakiler(p, 10);
            var seviye = Math.min(yakinlar.length, 4);

            p.executeCommand("effect @s 5 2 " + seviye + " true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 10 - Super Nefes (onundeki varliklari it + yavaslat)
    {
        tikla: function(p) {
            var konum = p.getPosition();
            var bakis = p.getLook();

            p.executeCommand(
                "particle minecraft:cloud " +
                (konum.x + bakis.x * 2).toFixed(2) + " " +
                (konum.y + 1.3).toFixed(2) + " " +
                (konum.z + bakis.z * 2).toFixed(2) +
                " 0.3 0.1 0.3 0.02 15"
            );

            var yakinlar = civardakiler(p, 6);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].addMotion(bakis.x * 0.6, 0.15, bakis.z * 0.6);
                yakinlar[i].executeCommand("effect @s 2 2 3 true");
            }
        },
        aralik: 20
    },
```
