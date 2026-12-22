# ceo_rulet_tek.js — prizeBurst() (satır 277)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

```javascript
function prizeBurst(p,r){
    var o=ODULLER[r.prize];
    particles(p,o.ozel==='kaybolma'?'portal':(r.prize===7||r.prize===8?'largesmoke':'fireworksSpark'),24);
    sound(p,r.prize===7||r.prize===8?'minecraft:block.note.bass':'minecraft:entity.player.levelup',r.prize===8?0.6:1.2);
}
```
