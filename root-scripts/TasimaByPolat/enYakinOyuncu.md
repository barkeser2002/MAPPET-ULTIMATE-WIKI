# TasimaByPolat.js — enYakinOyuncu() (satır 231)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
/* Aynı boyutta, senden başka en yakın oyuncuyu döndürür (yoksa null). */
function enYakinOyuncu(c, player) {
    var liste = null;

    try {
        liste = c.getServer().getAllPlayers();
    } catch (e) {
        return null;
    }

    if (liste == null) {
        return null;
    }

    var adet = (typeof liste.size === "function") ? liste.size() : liste.length;
    var benimPoz = player.getPosition();
    var enYakin = null;
    var enKisa = 0;

    for (var i = 0; i < adet; i++) {
        var aday = (typeof liste.get === "function") ? liste.get(i) : liste[i];

        if (aday == null || aday.isSame(player)) {
            continue;
        }

        if (aday.getDimension() != player.getDimension()) {
            continue;
        }

        var mesafe = benimPoz.subtract(aday.getPosition()).length();

        if (MAKS_MESAFE > 0 && mesafe > MAKS_MESAFE) {
            continue;
        }

        if (enYakin == null || mesafe < enKisa) {
            enYakin = aday;
            enKisa = mesafe;
        }
    }

    return enYakin;
}
```
