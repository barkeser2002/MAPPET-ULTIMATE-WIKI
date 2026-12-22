# athenaarena2.js — cardPos() (satır 503)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function cardPos(i) { return [GX0 + (i % 4) * (CARD_W + CARD_GX), GY0 + Math.floor(i / 4) * (CARD_H + CARD_GY)]; }
```
