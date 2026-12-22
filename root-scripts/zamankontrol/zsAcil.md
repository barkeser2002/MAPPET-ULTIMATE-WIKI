# zamankontrol.js — zsAcil() (satır 2259)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsAcil(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        bildir(p, "Acil sıfırlama: " + acilSifirla(c, p) + " oyuncu kontrol edildi.");
    }
    catch (err) { hataGoster(c, "zsAcil", err); }
}
```
