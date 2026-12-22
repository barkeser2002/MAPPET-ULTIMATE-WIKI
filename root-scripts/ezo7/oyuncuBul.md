# ezo7.js — oyuncuBul() (satır 207)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, w, ad) {
    try {
        var pl = c.getServer().getPlayer(String(ad));

        if (pl) return pl;
    } catch (e) {}

    try {
        var list = w.getPlayers();

        for (var i = 0; i < list.size(); i++) {
            var p = list.get(i);

            if (p && String(p.getName()) === String(ad)) {
                return p;
            }
        }
    } catch (e2) {}

    return null;
}
```
