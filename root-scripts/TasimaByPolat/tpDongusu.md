# TasimaByPolat.js — tpDongusu() (satır 212)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
/*
 * Her TP_ARALIK tickte hedefi sana ışınlayan döngü. scheduleScript ile kendini yeniden
 * planlar. Script durdurulunca (state sıfırlanınca) ya da yeni bir döngü başlayınca biter.
 */
function tpDongusu(c, player, hedefAd, donguId) {
    c.scheduleScript(TP_ARALIK, function (ev) {
        var st = player.getStates();

        if (st.getNumber(STATE_AKTIF) != 1 || st.getNumber(STATE_DONGU) != donguId) {
            return;   // durduruldu ya da başka döngü devraldı
        }

        ev.executeCommand(tpKomutu(hedefAd, player.getName()));
        tpDongusu(ev, player, hedefAd, donguId);
    });
}
```
