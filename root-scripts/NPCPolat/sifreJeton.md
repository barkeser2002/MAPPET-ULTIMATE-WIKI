# NPCPolat.js — sifreJeton() (satır 336)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreJeton(player)
{
    return sha256Hex(SIFRE_HASH + "|" + player.getUniqueId());
}
```
