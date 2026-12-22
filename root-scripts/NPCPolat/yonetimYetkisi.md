# NPCPolat.js — yonetimYetkisi() (satır 131)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yönetim ekranını (NPC Yönetim Ekleme) kullanabilir mi? = (sahip ya da tam yetkili) VE şifreyi girmiş
function yonetimYetkisi(c, player)
{
    return (sahipMi(player) || tamYetkiliMi(c, player)) && sifreOnayli(c, player);
}
```
