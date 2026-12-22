# lae.js — main() (satır 1)

[← lae.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = c.getSubject();
    var name = player ? player.getName() : "OyuncuAdi";

    // 1. En yakın hedefe 'donmus' etiketi ver
    c.executeCommand("/scoreboard players tag @a[name=!" + name + ",c=1,r=20] add donmus");

    // 2. Kilitleme ve sade parçacık döngüsü
    var loop = function() {
        // Sadece hafif, sıradan ve az sayıda duman (2 adet)
        c.executeCommand("/execute @a[tag=donmus] ~ ~ ~ particle smoke ~ ~0.8 ~ 0.2 0.3 0.2 0.01 2");

        // Electroblob's Wizardry paralysis efekti
        c.executeCommand("/effect @a[tag=donmus] ebwizardry:paralysis 2 0 true");

        // Döngüyü her saniye (20 tick) tekrarla
        c.scheduleScript(20, loop);
    };

    loop();
}
```
