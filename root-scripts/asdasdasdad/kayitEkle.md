# asdasdasdad.js — kayitEkle() (satır 682)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  UYGULAMA
// ---------------------------------------------------------------------
function kayitEkle(c, op, hedef, olay) {
    try {
        var l = jparse(SS(c).getString("kr_kayit"), []);
        l.push({ t: simdi(), op: String(op), h: String(hedef), o: String(olay) });
        while (l.length > AYAR.sonKayit) l.shift();
        SS(c).setString("kr_kayit", JSON.stringify(l));
    } catch (err) {}
}
```
