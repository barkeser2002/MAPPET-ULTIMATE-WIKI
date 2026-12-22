# zamankontrol.js — kayitDurdur() (satır 541)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitDurdur()
{
    var D = depo();

    ctlSet("kayit_aktif", false);
    D.get("d").clear();
    D.get("m").clear();
    D.get("h").clear();
    D.get("geri").clear();
}
```
