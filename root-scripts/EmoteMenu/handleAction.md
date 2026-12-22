# EmoteMenu.js — handleAction() (satır 119)

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleAction(c, action) {
    var player = c.getSubject();
    var playerName = player.getName(); // Oyuncunun ismini alıyoruz
    
    // c.executeCommand() kullanarak komutları konsoldan (yetki sorunu olmadan) çalıştırıyoruz.
    if (action === "Yat") {
        c.executeCommand("mp event trigger " + playerName + " Yat");
    } else if (action === "Kalk") {
        c.executeCommand("mp event trigger " + playerName + " Kalk");
    } else if (action === "Otur") {
        c.executeCommand("mp event trigger " + playerName + " Otur");
    } else if (action === "İşaret") {
        c.executeCommand("mp event trigger " + playerName + " Isaret");
    } else if (action === "Boş Slot 1") {
        // Burayı istediğin gibi doldur (Konsoldan çalışır)
        // c.executeCommand("mp event trigger " + playerName + " Bos1");
    } else if (action === "Boş Slot 2") {
        // Burayı istediğin gibi doldur (Konsoldan çalışır)
        // c.executeCommand("mp event trigger " + playerName + " Bos2");
    }
}
```
