# sonsuzlukeldiveni.js — geriGetir() (satır 1102)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriGetir(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkili(p)) { mesaj(p, "Yetkin yok."); return; }

        var n = geriGetirHepsi(c);

        baslikHerkese(oyuncular(c), SS + "a" + SS + "l\u2600 GER\u0130 D\u00d6N\u00dc\u015e", SS + "7Evren yeniden bir b\u00fct\u00fcn...", 10, 70, 25);
        mesaj(p, n + " ki\u015fi geri getirildi.");
    }
    catch (err) { hataGoster(c, "geriGetir", err); }
}
```
