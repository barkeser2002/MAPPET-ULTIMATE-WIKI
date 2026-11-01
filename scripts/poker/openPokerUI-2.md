# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](openPokerUI.md) · [sonraki](openPokerUI-3.md)

```javascript
    var statusBg = ui.graphics().rx(0.5).ry(0.5, -80).wh(160, 16).anchor(0.5);
    statusBg.rect(0, 0, 160, 16, 0x99000000);
    statusBg.rect(0, 15, 160, 1, 0xFF55FF55);

    var status = ui.label("§7Durum: §a§lBEKLENİYOR...").color(0xFFFFFF).labelAnchor(0.5);
    status.rx(0.5).ry(0.5, -80).wh(160, 16).anchor(0.5);

    // Oyuncu Listesi Paneli
    var pListBg = ui.graphics().rx(0.5).ry(0.5, -15).wh(180, 84).anchor(0.5);
    pListBg.rect(0, 0, 180, 84, 0xDD111111);
    pListBg.rect(0, 0, 180, 1, 0xFF888888);
    pListBg.rect(0, 83, 180, 1, 0xFF888888);
    pListBg.rect(0, 0, 1, 84, 0xFF888888);
    pListBg.rect(179, 0, 1, 84, 0xFF888888);

    var pListText = "§6§lMasadaki Oyuncular:\n";
    for (var i = 0; i < data.players.length; i++) {
      var isHost = (data.players[i].name === data.host) ? " §e[Host]" : "";
      pListText += "§a• " + data.players[i].name + " §7- §a$" + data.players[i].money + isHost + "\n";
    }
    var pList = ui.text(pListText).rx(0.5).ry(0.5, -15).wh(170, 76).anchor(0.5);

    // Buton Grupları (Katıl, Çık, Kapat)
    if (pIndex === -1) {
      // Spectator katılıyor
      var btnJoin = ui.button("§a§lMasaya Katıl").id("lobby_join_" + data.id);
      btnJoin.rx(0.5, -55).ry(0.5, 60).wh(100, 20).anchor(0.5);
      
      var btnLeave = ui.button("§e§lLobiye Dön").id("btn_leave");
      btnLeave.rx(0.5, 55).ry(0.5, 60).wh(100, 20).anchor(0.5);
    } else {
      if (data.host === playerName) {
        if (data.players.length >= 2) {
          var btnStart = ui.button("§2§lOyunu Başlat").id("btn_start");
          btnStart.rx(0.5, -100).ry(0.5, 60).wh(90, 20).anchor(0.5);
        } else {
```
