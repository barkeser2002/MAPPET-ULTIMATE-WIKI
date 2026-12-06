# codemanbilgisayar.js — oyuncuListesi() (satır 421)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuListesi() {
    var out = [];
    try {
        var ps = SERVER.getAllPlayers();
        for (var i = 0; i < ps.size(); i++) out.push(ps.get(i));
    } catch (e) {
        try { var it = SERVER.getAllPlayers().iterator(); while (it.hasNext()) out.push(it.next()); } catch (e2) {}
    }
    return out;
}
```
