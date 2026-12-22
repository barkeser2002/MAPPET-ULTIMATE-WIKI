# KaranlikPortalPolat.js — isimListesi() (satır 983)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function isimListesi(liste)
{
    var adlar = [];

    for (var i = 0; i < liste.length; i++) adlar.push(liste[i].ad);

    return adlar.join(", ");
}
```
