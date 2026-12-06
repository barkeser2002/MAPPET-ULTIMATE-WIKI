# codemanbilgisayar.js — postaGonderEk() (satır 3526)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ekObj (iletilen ek) destegiyle gonderim
function postaGonderEk(c, p, y) {
    var t = { kime: y.kime, konu: y.konu, icerik: y.icerik, ekId: y.ekId, kargo: y.kargo, taslakId: y.taslakId, onem: y.onem };
    if (y.ekObj && !y.ekId) {
        // gecici olarak eki dosya gibi davrandir
        var eskiOlustur = ekOlustur;
        var obj = y.ekObj;
        ekOlustur = function (pp, id) { return id === "__ilet" ? obj : eskiOlustur(pp, id); };
        t.ekId = "__ilet";
        try { return postaGonder(c, p, t); } finally { ekOlustur = eskiOlustur; }
    }
    return postaGonder(c, p, t);
}
```
