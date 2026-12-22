# enerjikalkanibypolat.js — kalkanTick() (satır 190)

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------- TICK (her tick çalışır) ----------------------
function kalkanTick(c) {
    var player = c.getSubject();
    if (player == null) {
        cmd(c, 'tellraw @a {"text":"[kalkan] zamanlanmis cagrida oyuncu bulunamadi","color":"red"}');
        return;
    }
    try { _tick(c, player, false); }
    catch (e) {
        try { c.getServer().getStates().setNumber("kalkan_aktif_" + kimlik(player), 0); } catch (e2) {}
        player.send("§c[kalkan hata] " + e + " (satir " + e.lineNumber + ")");
    }
}
```
