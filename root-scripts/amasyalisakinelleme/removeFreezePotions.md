# amasyalisakinelleme.js — removeFreezePotions() (satır 1080)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeFreezePotions(e) {
    var names = ["slowness", "weakness", "mining_fatigue", "jump_boost"];

    for (var i = 0; i < names.length; i++) {
        try {
            var potion = mappet.getPotion(names[i]);

            if (potion !== null && potion !== undefined) {
                e.removePotion(potion);
            }
        } catch (ex) {
        }
    }
}
```
