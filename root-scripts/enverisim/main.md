# enverisim.js — main() (satır 1)

[← enverisim.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var attacker = c.getSubject(); // Vuran oyuncu
    var victim = c.getObject();    // Vurulan oyuncu

    // Bazı sürümlerde subject/object yer değişebilir,
    // bu yüzden ikisinin de oyuncu olduğunu kontrol ediyoruz
    if (!attacker || !victim) return;
    if (!attacker.isPlayer() || !victim.isPlayer()) return;
    if (attacker.isSame(victim)) return;

    openInvSee(c, attacker, victim);
}
```
