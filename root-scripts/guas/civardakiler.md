# guas.js — civardakiler() (satır 110)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function civardakiler(p, yaricap) {
    var hepsi = p.getWorld().getEntities("@e[type=!Player]");
    var sonuc = [];

    for (var i = 0; i < hepsi.length; i++) {
        if (hepsi[i].isEntityInRadius(p, yaricap)) {
            sonuc.push(hepsi[i]);
        }
    }

    return sonuc;
}
```
