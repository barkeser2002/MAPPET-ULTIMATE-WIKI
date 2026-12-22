# TasimaByPolat.js — main() (satır 54)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var player = oyuncuyuBul(c);

    if (player == null || !player.isPlayer()) {
        return;
    }

    var states = player.getStates();

    // Zaten aktifse: durdur, değilse: başlat
    if (states.has(STATE_AKTIF) && states.getNumber(STATE_AKTIF) == 1) {
        durdur(c, player, states);
    } else {
        baslat(c, player, states);
    }
}
```
