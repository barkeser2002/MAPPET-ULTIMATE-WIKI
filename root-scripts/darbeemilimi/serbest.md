# darbeemilimi.js — serbest() (satır 43)

[← darbeemilimi.js](index.md) · [← Master](../../wiki.md)

```javascript
function serbest(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var states = oyuncu.getStates();
    var enerji = states.getNumber("darbe_enerji");

    var gecen = Date.now() - states.getNumber("darbe_zaman");
    var sizma = Math.floor(gecen / SIZMA_SURE);
    if (sizma > 0) {
        enerji = enerji * Math.pow(1 - SIZMA_ORAN, sizma);
    }

    if (enerji < MIN_ENERJI) {
        oyuncu.send("§7Yeterli enerji birikmedi. (" + Math.floor(enerji) + "/" + MIN_ENERJI + ")");
        return;
    }

    var hedef = hedefBul(c, oyuncu);
    if (!hedef) {
        oyuncu.send("§eBakışınızda kimse bulunamadı.");
        return;
    }

    states.setNumber("darbe_enerji", 0);

    var verilen = enerji * CARPAN;
    hedef.damage(verilen);

    oyuncu.send("§c§lKARŞI SALDIRI! §e" + Math.floor(verilen) + " §chasar boşaltıldı.");
    hedef.send("§4" + oyuncu.getName() + " biriktirdiği tüm enerjiyi sana boşalttı!");
}
```
