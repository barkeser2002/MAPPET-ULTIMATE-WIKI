# codemanbilgisayar.js — hizSiniri() (satır 952)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// gonderim siniri (bellekte)
function hizSiniri(p) {
    var k = "pcrl_" + lk(pName(p));
    var a = hafizaAl(k, []), n = nowMs(), yeni = [];
    for (var i = 0; i < a.length; i++) if (n - a[i] < 60000) yeni.push(a[i]);
    if (yeni.length && n - yeni[yeni.length - 1] < CONFIG.gonderBekleme)
        return "Biraz bekle (" + Math.ceil((CONFIG.gonderBekleme - (n - yeni[yeni.length - 1])) / 1000) + " sn).";
    if (yeni.length >= CONFIG.dakikaLimit) return "Cok hizli gonderiyorsun. 1 dakika bekle.";
    yeni.push(n);
    hafizaYaz(k, yeni);
    return "";
}
```
