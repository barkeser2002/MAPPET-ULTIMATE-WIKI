# ezo8.js — oyuncuBul() (satır 161)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, w, ad) {
    try {
        var p = c.getServer().getPlayer(String(ad));

        if (p) return p;
    } catch (e) {}

    try {
        var list = w.getPlayers();

        for (var i = 0; i < list.size(); i++) {
            var pl = list.get(i);

            if (pl && String(pl.getName()) === String(ad)) {
                return pl;
            }
        }
    } catch (e2) {}

    return null;
}
```
