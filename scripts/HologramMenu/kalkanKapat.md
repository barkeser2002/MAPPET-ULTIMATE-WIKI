# HologramMenu.js — kalkanKapat() (satır 484)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanKapat(c, player)
{
    if (!mappet.get(CONFIG.kalkan_state))
    {
        player.send("§e§l[E.N.S.] Kalkan zaten kapalı!");
        return;
    }
    mappet.set(CONFIG.kalkan_state, false);
    mappet.set(CONFIG.kalkan_runid, 0);
    player.send("§c§l[E.N.S.] Bölge koruma kalkanı kapatıldı!");
}
```
