# codemanbilgisayar.js — otoYanit() (satır 1111)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function otoYanit(c, hl, had, hAyar, gonderen, konu) {
    try {
        if (!hAyar || !hAyar.oto || !trim(hAyar.otoMetin)) return;
        var k = "pcoto_" + hl + "_" + lk(gonderen);
        var son = hafizaAl(k, 0);
        if (nowMs() - son < 6 * 3600000) return;
        hafizaYaz(k, nowMs());
        var kutu = kutuAl(gonderen);
        if (!yerAc(kutu)) return;
        kutu.unshift({ id: uid("m"), kim: had, kimL: hl, kime: gonderen, konu: "Otomatik yanit: " + konu,
                       icerik: trim(hAyar.otoMetin), ts: nowMs() + 1, okundu: false, kutu: "gelen", yildiz: false, oto: true });
        kutuYaz(gonderen, kutu);
    } catch (e) {}
}
```
