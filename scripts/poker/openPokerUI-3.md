# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](openPokerUI-2.md) · [sonraki](openPokerUI-4.md)

```javascript
          var btnStart = ui.button("§e§lBaşlat (Test)").id("btn_start");
          btnStart.rx(0.5, -100).ry(0.5, 60).wh(90, 20).anchor(0.5);
        }

        var btnLeave = ui.button("§e§lLobiye Dön").id("btn_leave");
        btnLeave.rx(0.5, 0).ry(0.5, 60).wh(90, 20).anchor(0.5);

        var btnClose = ui.button("§4§lMasayı Kapat").id("btn_close");
        btnClose.rx(0.5, 100).ry(0.5, 60).wh(90, 20).anchor(0.5);
      } else {
        var waitBg = ui.graphics().rx(0.5).ry(0.5, 35).wh(200, 16).anchor(0.5);
        waitBg.rect(0, 0, 200, 16, 0x55000000);

        var waitLbl = ui.label("§eKurucunun oyunu başlatması bekleniyor...").labelAnchor(0.5);
        waitLbl.rx(0.5).ry(0.5, 35).wh(200, 16).anchor(0.5);

        var btnLeave = ui.button("§c§lMasadan Çık").id("btn_leave");
        btnLeave.rx(0.5).ry(0.5, 60).wh(120, 20).anchor(0.5);
      }
    }
  }
  // OYUN OYNANIYOR DURUMU
  else if (data.state === "playing") {
    // Yerdeki Kartlar (Visuals)
    var comFrame = ui.graphics().rx(0.5).ry(0.5, -38).wh(180, 48).anchor(0.5);
    comFrame.rect(0, 0, 180, 48, 0x55000000);
    comFrame.rect(0, 0, 180, 1, 0x33FFFFFF);
    comFrame.rect(0, 47, 180, 1, 0x33FFFFFF);

    for (var j = 0; j < 5; j++) {
      var card = (j < data.community_cards.length) ? data.community_cards[j] : null;
      drawCardComponent(ui, card, 0.5, 0.5, -68 + j * 34, -38);
    }

    // POT Göstergesi
    var potBg = ui.graphics().rx(0.5).ry(0.5, 12).wh(120, 18).anchor(0.5);
    potBg.rect(0, 0, 120, 18, 0xCC111111);
    potBg.rect(0, 0, 120, 1, 0xFFD4AF37);
    potBg.rect(0, 17, 120, 1, 0xFFD4AF37);
```
