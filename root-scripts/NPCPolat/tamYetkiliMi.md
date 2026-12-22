# NPCPolat.js — tamYetkiliMi() (satır 125)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function tamYetkiliMi(c, player)
{
    return tamYetkiListe(c).indexOf(String(player.getName()).toLowerCase()) >= 0;
}
```
