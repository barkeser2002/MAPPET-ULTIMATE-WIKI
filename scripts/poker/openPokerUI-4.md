# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](openPokerUI-3.md) · [sonraki](openPokerUI-5.md)

```javascript
    var potLbl = ui.label("§6§lPOT: §e$" + data.pot).labelAnchor(0.5);
    potLbl.rx(0.5).ry(0.5, 12).wh(120, 18).anchor(0.5);

    // Kendi Kartları Panel (Visuals)
    if (pIndex !== -1 && !data.players[pIndex].folded) {
      var myCards = data.players[pIndex].cards;
      
      var myCardTitle = ui.label("§b§lKendi Kartların").labelAnchor(0.5);
      myCardTitle.rx(0.5).ry(0.5, 45).wh(120, 14).anchor(0.5);

      drawCardComponent(ui, myCards[0], 0.5, 0.5, -18, 70);
      drawCardComponent(ui, myCards[1], 0.5, 0.5, 18, 70);
    } else if (pIndex !== -1 && data.players[pIndex].folded) {
      var foldedLbl = ui.label("§c§lÇEKİLDİN (FOLDED)").labelAnchor(0.5);
      foldedLbl.rx(0.5).ry(0.5, 70).wh(180, 20).anchor(0.5);
    }

    // Sıra Göstergesi
    var currentPlayer = data.players[data.turn_index].name;

    var turnBg = ui.graphics().rx(0.5).ry(0.5, -95).wh(180, 16).anchor(0.5);
    turnBg.rect(0, 0, 180, 16, 0x88000000);
    turnBg.rect(0, 15, 180, 1, 0xFF55FFFF);

    var turnLbl = ui.label("§bSıra: §e§l" + currentPlayer).labelAnchor(0.5);
    turnLbl.rx(0.5).ry(0.5, -95).wh(180, 16).anchor(0.5);

    // Sol Oyuncu Paneli (Dışarıda, xOffset = -275)
    var leftPanel = ui.graphics().rx(0.5, -275).ry(0.5, 10).wh(105, 140).anchor(0.5);
    leftPanel.rect(0, 0, 105, 140, 0xDD111111);
    leftPanel.rect(0, 0, 105, 1, 0xFFD4AF37);
    leftPanel.rect(0, 139, 105, 1, 0xFFD4AF37);
    leftPanel.rect(0, 0, 1, 140, 0xFFD4AF37);
    leftPanel.rect(104, 0, 1, 140, 0xFFD4AF37);

    var infoText = "§6§lOyuncular:\n";
    for (var i = 0; i < data.players.length; i++) {
      var p = data.players[i];
```
