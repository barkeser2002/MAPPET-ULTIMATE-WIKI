# TasimaByPolat.js — durdur() (satır 156)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- DURDUR ----------
function durdur(c, player, states) {
    var hedefAd = states.getString(STATE_HEDEF);
    var eskiMorph = states.getString(STATE_ESKI_MORPH);

    // Teleport döngüsünü durdur (döngü, state sıfırlanınca kendiliğinden biter).
    // Eski sürümden kalmış tekrarlı komut varsa onu da temizle.
    player.removeRepeatingCommand(tpKomutu(hedefAd, player.getName()));

    // Hedefi survival'a al
    if (hedefAd != "") {
        c.executeCommand("gamemode " + DURDUR_GM + " " + hedefAd);
    }

    // Eski morphunu geri yükle (kayıt boşsa morphsuz haline dön)
    if (eskiMorph == "") {
        player.setMorph(null);
    } else {
        player.setMorph(mappet.createMorph(mappet.createCompound(eskiMorph)));
    }

    // Durumu temizle
    states.reset(STATE_AKTIF);
    states.reset(STATE_HEDEF);
    states.reset(STATE_ESKI_MORPH);
    states.reset(STATE_DONGU);

}
```
