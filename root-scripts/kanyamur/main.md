# kanyamur.js — main() (satır 5)

[← kanyamur.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    c.executeCommand("/weather rain");

    var gecenSaniye = 0;
    
    // Her saniye (20 tick) çalışan döngü
    c.scheduleScript(20, function() {
        gecenSaniye++;

        // 1. Kırmızı parçacıklar (Her saniye düzenli yağar)
        for (var k = 0; k < 40; k++) {
            var rx = (Math.random() * (MENZIL * 2) - MENZIL).toFixed(1);
            var rz = (Math.random() * (MENZIL * 2) - MENZIL).toFixed(1);
            var ry = (4 + Math.random() * 4).toFixed(1);
            
            c.executeCommand("/execute @p ~ ~ ~ particle reddust ~" + rx + " ~" + ry + " ~" + rz + " 0 0 0 0 1");
        }

        // 2. Hasar: Sadece 2 saniyede bir uygulanır (Seviye 5 = ~150 Hasar)
        if (gecenSaniye % 2 === 0) {
            c.executeCommand("/effect @a[name=!" + MUAFIYET_ISMI + ",r=" + MENZIL + "] minecraft:instant_damage 1 5 true");
        }

        // 50 saniye boyunca çalışır
        if (gecenSaniye < TOPLAM_SANIYE) {
            c.scheduleScript(20, arguments.callee);
        }
    });
}
```
