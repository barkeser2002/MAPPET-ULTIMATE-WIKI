# NPCPolat.js — sifreDenemeSifirla() (satır 386)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreDenemeSifirla(c, player)
{
    c.getServer().getStates().setNumber("bot_deneme_" + String(player.getUniqueId()), 0);
}
```
