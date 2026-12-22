# NPCPolat.js — sifreAnahtar() (satır 331)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Onay kaydi: sunucu state'inde oyuncunun UUID'sine bagli bir "onay jetonu".
// Jeton sifre ozetine de bagli oldugu icin sifre degisirse eski onaylar gecersiz olur.
function sifreAnahtar(player)
{
    return "bot_onay_" + player.getUniqueId();
}
```
