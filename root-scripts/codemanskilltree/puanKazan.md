# codemanskilltree.js — puanKazan() (satır 2026)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function puanKazan(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    var miktar = Math.floor(veriSayi(c, "miktar", 1));
    var yeni = puanEkle(c, p, miktar);
    mesaj(p, "Toplam puanin: " + yeni, { t: "puan", b: "+" + miktar + " KAN PUANI" });
}
```
