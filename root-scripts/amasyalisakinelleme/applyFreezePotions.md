# amasyalisakinelleme.js — applyFreezePotions() (satır 1060)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyFreezePotions(e) {
    // [efekt, seviye]; süre kısa tutulur, döngü sürekli tazeler
    var list = [["slowness", 10], ["weakness", 20], ["mining_fatigue", 20]];

    if (e.isPlayer()) {
        list.push(["jump_boost", 128]);
    }

    for (var i = 0; i < list.length; i++) {
        try {
            var potion = mappet.getPotion(list[i][0]);

            if (potion !== null && potion !== undefined) {
                e.applyPotion(potion, 40, list[i][1], false);
            }
        } catch (ex) {
        }
    }
}
```
