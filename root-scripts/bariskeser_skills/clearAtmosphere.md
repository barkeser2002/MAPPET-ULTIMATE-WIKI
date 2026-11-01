# bariskeser_skills.js — clearAtmosphere() (satır 2237)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearAtmosphere(c, center, range) {
    if (!bkSky()) return;
    var pls = nearbyPlayers(c, center, range + 12);
    for (var i = 0; i < pls.length; i++) {
        try { skyTo(pls[i], ""); fogTo(pls[i], 0, 0, 0, false); } catch (e) {}
    }
}
```
