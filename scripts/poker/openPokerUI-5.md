# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](openPokerUI-4.md) · [sonraki](openPokerUI-6.md)

```javascript
      var marker = (i === data.turn_index) ? "§a> " : "§8• ";
      var fText = p.folded ? " §c[F]" : "";
      infoText += marker + "§f" + p.name + "\n  §e$" + p.bet + "§7/§a$" + p.money + fText + "\n";
    }
    var infoList = ui.text(infoText).rx(0.5, -275).ry(0.5, 10).wh(95, 132).anchor(0.5);

    // ÖĞRETİCİ PANELİ CHEAT SHEET (Sağ Dış Üst, xOffset = 275)
    var tutorialBg = ui.graphics().rx(0.5, 275).ry(0.5, -115).wh(100, 70).anchor(0.5);
    tutorialBg.rect(0, 0, 100, 70, 0xDD111111);
    tutorialBg.rect(0, 0, 100, 1, 0xFFD4AF37);
    tutorialBg.rect(0, 69, 100, 1, 0xFFD4AF37);
    tutorialBg.rect(0, 0, 1, 70, 0xFFD4AF37);
    tutorialBg.rect(99, 0, 1, 70, 0xFFD4AF37);

    var tutorialText = "§6§lPOKER ELLERİ\n" +
      "§e1. Royal Flush\n" +
      "§e2. Str. Flush\n" +
      "§f3. Kare (4s)\n" +
      "§f4. Full House\n" +
      "§a5. Renk (Flush)\n" +
      "§a6. Kent (Str.)\n" +
      "§77. Üçlü  8. Döper\n" +
      "§79. Per  10. Yüksek";
    var tutorialList = ui.text(tutorialText).rx(0.5, 275).ry(0.5, -115).wh(94, 64).anchor(0.5);

    // Oynama HUD'u (Dışarıda, xOffset = 275)
    if (pIndex !== -1 && currentPlayer === playerName && !data.players[pIndex].folded) {
      var rightPanel = ui.graphics().rx(0.5, 275).ry(0.5, 0).wh(100, 80).anchor(0.5);
      rightPanel.rect(0, 0, 100, 80, 0xEE111111);
      rightPanel.rect(0, 0, 100, 1, 0xFF55FF55);
      rightPanel.rect(0, 79, 100, 1, 0xFF55FF55);
      rightPanel.rect(0, 0, 1, 80, 0xFF55FF55);
      rightPanel.rect(99, 0, 1, 80, 0xFF55FF55);

      var betInput = ui.trackpad(50).id("bet_input").limit(0, data.players[pIndex].money);
```
