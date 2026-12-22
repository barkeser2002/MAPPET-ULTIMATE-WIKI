# guas.js — GUC_UYGULAMA (satır 123)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](GUC_UYGULAMA.md) · [sonraki](GUC_UYGULAMA-3.md)

```javascript
            var yakinlar = civardakiler(p, 8);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].executeCommand("effect @s 2 2 1 true");
            }
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 4 - Super Refleks
    {
        tikla: function(p) {
            p.executeCommand("effect @s 11 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 5 - Super Duyular (gece gorusu + yakin canlilari parlat)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 16 2 0 true");

            var yakinlar = civardakiler(p, 20);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].executeCommand("effect @s 24 3 0 true");
            }
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 6 - Sarjli Yumruk (yuksek yakin dovus hasari)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 5 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 7 - Mor Lazer Gozler (gercek nisan alma + hasar)
    {
        tikla: function(p) {
            var konum = p.getPosition();
            var bakis = p.getLook();

            var gozX = konum.x, gozY = konum.y + 1.6, gozZ = konum.z;
            var menzil = 20;
            var vuruldu = null;
            var civar = civardakiler(p, menzil + 2);
```
