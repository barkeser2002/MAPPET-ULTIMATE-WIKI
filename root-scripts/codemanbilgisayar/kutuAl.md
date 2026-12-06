# codemanbilgisayar.js — kutuAl() (satır 828)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutuAl(lad) {
    lad = lk(lad);
    var k = "pc_mail_" + lad;
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = []; ONB[k] = arr; return arr; }
    if (!ONB[k + "#n"]) {
        ONB[k + "#n"] = 1;
        var deg = false;
        for (var i = 0; i < arr.length; i++) {
            var m = arr[i];
            if (!m || typeof m !== "object") { arr.splice(i, 1); i--; deg = true; continue; }
            if (!m.id) { m.id = uid("m"); deg = true; }
            if (!KUTULAR[m.kutu]) { m.kutu = "gelen"; deg = true; }
            if (typeof m.ts !== "number") { m.ts = nowMs() - i * 60000; deg = true; }
            if (!m.kim) { m.kim = "Sistem"; deg = true; }
            if (m.kimL === undefined) { m.kimL = lk(m.kim); deg = true; }
            if (m.konu === undefined || m.konu === null) { m.konu = ""; deg = true; }
            if (m.icerik === undefined || m.icerik === null) { m.icerik = ""; deg = true; }
            if (typeof m.okundu !== "boolean") { m.okundu = m.kutu !== "gelen"; deg = true; }
            if (m.kime === undefined) { m.kime = ""; deg = true; }
        }
        if (deg) kaydet(k, arr);
    }
    return arr;
}
```
