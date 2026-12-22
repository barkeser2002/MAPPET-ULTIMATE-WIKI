# NPCPolat.js — yetkiTemel() (satır 137)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sahip ya da yetki verilen kişi mi? (şifre HENÜZ kontrol edilmez)
function yetkiTemel(c, player)
{
    if (sahipMi(player)) return true;
    if (tamYetkiliMi(c, player)) return true;

    var ad = String(player.getName()).toLowerCase();
    var l = yetkiListe(c);

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] === ad) return true;
    }

    return false;
}
```
