# test.js — saatStr() (satır 181)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function saatStr(ayar) {
    try {
        var d = new Date();
        var h = d.getHours();
        if (ayar && ayar.saat24 === false) {
            var ap = h >= 12 ? "PM" : "AM";
            var hh = h % 12;
            if (hh === 0) hh = 12;
            return ikiHane(hh) + ":" + ikiHane(d.getMinutes()) + " " + ap;
        }
        return ikiHane(h) + ":" + ikiHane(d.getMinutes());
    } catch (e) {
        return "00:00";
    }
}
```
