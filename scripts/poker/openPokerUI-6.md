# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](openPokerUI-5.md)

```javascript
      betInput.rx(0.5, 275).ry(0.5, -22).wh(80, 20).anchor(0.5);

      var btnBet = ui.button("§a§lBahis / Gör").id("btn_bet");
      btnBet.rx(0.5, 275).ry(0.5, 3).wh(80, 18).anchor(0.5);

      var btnFold = ui.button("§c§lÇekil (Fold)").id("btn_fold");
      btnFold.rx(0.5, 275).ry(0.5, 25).wh(80, 18).anchor(0.5);
    }

    // HOST Yetkileri (Dışarıda, xOffset = -275, Sol Üst)
    if (data.host === playerName) {
      var btnNextStage = ui.button("§b§lYere Kart Aç").id("btn_stage");
      btnNextStage.rx(0.5, -275).ry(0.5, -85).wh(90, 16).anchor(0.5);

      var btnReset = ui.button("§e§lOyunu Sıfırla").id("btn_reset");
      btnReset.rx(0.5, -275).ry(0.5, -67).wh(90, 16).anchor(0.5);
      
      var btnClose = ui.button("§4§lMasayı Kapat").id("btn_close");
      btnClose.rx(0.5, -275).ry(0.5, -49).wh(90, 16).anchor(0.5);
    }

    // Lobiye Dönüş Butonu (Dışarıda, xOffset = -275)
    var btnLeave = ui.button("§e§lLobiye Dön").id("btn_leave");
    btnLeave.rx(0.5, -275).ry(0.5, 100).wh(90, 18).anchor(0.5);
  }

  // Ekranı Yenile (Dışarıda, xOffset = 275)
  var btnRefresh = ui.button("§7§lEkranı Yenile").id("btn_refresh");
  btnRefresh.rx(0.5, 275).ry(0.5, -60).wh(90, 18).anchor(0.5);

  var pStates = player.getStates();
  pStates.setNumber("programmatic_open", 1);
  player.openUI(ui, true);

  // Otomatik yenileme tetikle
  var now = Date.now();
  if (!pStates.has("refresh_active") || pStates.getNumber("refresh_active") < now - 3000) {
    pStates.setNumber("refresh_active", now);
    schedulePokerRefresh(c, playerName, tableId);
  }
}
```
