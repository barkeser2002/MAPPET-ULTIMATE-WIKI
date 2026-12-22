# uzaytasi.js — uzAcil() (satır 2450)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzAcil(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer() || !yetkiliMi(p)) return;

        bildir(p, etkilerKapat(c, null) + " etki kapatıldı.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
