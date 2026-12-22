# darbeemilimi.js — biriktir() (satır 22)

[← darbeemilimi.js](index.md) · [← Master](../../wiki.md)

```javascript
function biriktir(c) {
    var oyuncu = c.getSubject();
    if (!oyuncu || !oyuncu.isPlayer()) return;

    var hasar = c.getValue("damage");
    if (!hasar || hasar < ESIK) return;

    var states = oyuncu.getStates();
    var eski = states.getNumber("darbe_enerji");
    var yeni = Math.min(MAKS_ENERJI, eski + hasar * ORAN);

    states.setNumber("darbe_enerji", yeni);
    states.setNumber("darbe_zaman", Date.now());

    if (eski < HAZIR_SEVIYE && yeni >= HAZIR_SEVIYE) {
        oyuncu.send("§6§lDarbe Biriktirme: §eEnerji hazır! Karşı saldırı yapabilirsin.");
    } else {
        oyuncu.send("§6Birikmiş enerji: §e" + Math.floor(yeni) + "§6/" + MAKS_ENERJI);
    }
}
```
