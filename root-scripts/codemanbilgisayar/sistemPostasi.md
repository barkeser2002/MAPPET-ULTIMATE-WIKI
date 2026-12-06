# codemanbilgisayar.js — sistemPostasi() (satır 1098)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// sistemden (yonetici/oto yanit/iade) posta
function sistemPostasi(c, hedefAd, kim, konu, icerik, ekstra) {
    var hl = lk(hedefAd);
    var kutu = kutuAl(hl);
    if (!yerAc(kutu)) return false;
    var m = { id: uid("m"), kim: kim, kimL: lk(kim), kime: hedefAd, konu: konu, icerik: icerik, ts: nowMs(),
              okundu: false, kutu: "gelen", yildiz: false, sys: true };
    if (ekstra) for (var k in ekstra) if (ekstra.hasOwnProperty(k)) m[k] = ekstra[k];
    kutu.unshift(m);
    kutuYaz(hl, kutu);
    postaBildir(c, hedefAd, kim, konu, !!m.kargo);
    return true;
}
```
