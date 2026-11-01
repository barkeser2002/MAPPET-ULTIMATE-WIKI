# poker.js — generateDeck() (satır 52)

[← poker.js](index.md) · [← Master](../../wiki.md)

```javascript
function generateDeck() {
  var suits = ["♥", "♦", "♣", "♠"];
  var ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  var deck = [];

  for (var s = 0; s < suits.length; s++) {
    for (var r = 0; r < ranks.length; r++) {
      deck.push(ranks[r] + suits[s]);
    }
  }

  // Fisher-Yates Karıştırma Algoritması
  for (var i = deck.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = deck[i];
    deck[i] = deck[j];
    deck[j] = temp;
  }
  return deck;
}
```
