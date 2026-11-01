# ezoic_radyasyon.js — checkPermission() (satır 24)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function checkPermission(player) {
    if (!player) return false;
    if (player.getName() !== Config.AllowedPlayer) {
        player.send("§cBu karanlık güçleri kullanmaya yetkin yok! Sadece " + Config.AllowedPlayer + " kullanabilir.");
        return false;
    }
    return true;
}
```
