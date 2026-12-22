# NPCPolat.js — yetkiKontrol() (satır 161)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yetkisizse hata mesajı gönderir ve false döndürür
function yetkiKontrol(c)
{
    var player = c.getSubject();

    if (yetkiVar(c, player)) return true;

    if (yetkiTemel(c, player))
    {
        player.send("§c[HATA] Önce şifreyi girmen gerekiyor. §7Scripti menüden aç ve şifreyi yaz.");
    }
    else
    {
        player.send(HATA_YETKI);
    }

    try { player.closeUI(); } catch (err) {}

    return false;
}
```
