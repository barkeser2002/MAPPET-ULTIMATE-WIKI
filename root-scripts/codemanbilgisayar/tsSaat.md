# codemanbilgisayar.js — tsSaat() (satır 261)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function tsSaat(ts, s24) {
    try {
        var d = new Date(Number(ts)), h = d.getHours();
        if (s24 === false) { var ap = h >= 12 ? "PM" : "AM"; var hh = h % 12; if (hh === 0) hh = 12; return hh + ":" + ikiHane(d.getMinutes()) + " " + ap; }
        return ikiHane(h) + ":" + ikiHane(d.getMinutes());
    } catch (e) { return "--:--"; }
}
```
