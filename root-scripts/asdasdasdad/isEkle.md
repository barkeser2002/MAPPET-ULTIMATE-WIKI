# asdasdasdad.js — isEkle() (satır 292)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function isEkle(c, ad, tur, sn, ek) {
    var l = isler(c);
    var j = { h: String(ad), t: tur, bas: simdi(), bit: simdi() + sn * 1000, i: 0 };
    if (tur === "siluet" || tur === "takipci" || tur === "figur" || tur === "kopya" || tur === "303_takip") {
        j.uid = "k" + Math.floor(Math.random() * 900000 + 100000);
    }
    if (ek !== null && ek !== undefined) {
        for (var k in ek) if (Object.prototype.hasOwnProperty.call(ek, k)) j[k] = ek[k];
    }
    l.push(j);
    while (l.length > 40) l.shift();
    islerYaz(c, l);
    tickBaslat(c);
}
```
