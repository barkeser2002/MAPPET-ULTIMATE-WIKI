# ezo3.js — oyuncuBul() (satır 195)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuBul(c, w, ad) {
    try {
        var sp = c.getServer().getPlayer(String(ad));

        if (sp) return sp;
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
