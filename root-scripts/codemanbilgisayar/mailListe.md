# codemanbilgisayar.js — mailListe() (satır 923)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailListe(arr, kl, ara, sadeceOkunmamis) {
    var out = [], q = lk(trAscii(trim(ara)));
    for (var i = 0; i < arr.length; i++) {
        var m = arr[i];
        if (kl === "yildiz") { if (!m.yildiz || m.kutu === "cop") continue; }
        else if (m.kutu !== kl) continue;
        if (sadeceOkunmamis && m.okundu) continue;
        if (q) {
            var hay = lk(trAscii(m.kim + " " + m.kime + " " + m.konu + " " + m.icerik));
            if (hay.indexOf(q) < 0) continue;
        }
        out.push(m);
    }
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
}
```
