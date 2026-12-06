# codemanbilgisayar.js — ekOlustur() (satır 964)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekOlustur(p, ekId) {
    if (!ekId) return null;
    if (ekId.indexOf("g:") === 0) {
        var g = galeriBul(galeriAl(p), ekId.substring(2));
        if (!g) return null;
        return { tur: "cizim", ad: g.ad, px: g.px };
    }
    var f = dosyaBul(dosyalarAl(p), ekId);
    if (!f || f.tur === "folder") return null;
    if (f.tur === "cizim") {
        var g2 = galeriBul(galeriAl(p), f.galeriId);
        return g2 ? { tur: "cizim", ad: g2.ad, px: g2.px } : null;
    }
    return { tur: f.tur, ad: f.ad, icerik: str(f.icerik).substring(0, CONFIG.ekMaxKarakter) };
}
```
