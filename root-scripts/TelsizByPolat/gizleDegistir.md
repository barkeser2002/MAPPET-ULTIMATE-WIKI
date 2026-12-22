# TelsizByPolat.js — gizleDegistir() (satır 733)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gizleDegistir(c, p, ctx)
{
    var isim = p.getName();
    var yeni = gizliMi(c, isim) ? 0 : 1;

    sunucuDurum(c).setNumber("wp_gizli_" + isim, yeni);

    ctx.get("gizle").label(yeni === 1 ? "Numaramı Göster" : "Numaramı Gizle");
    ctx.get("numara_yazi").label(anaYaziMetni(c, p));
}
```
