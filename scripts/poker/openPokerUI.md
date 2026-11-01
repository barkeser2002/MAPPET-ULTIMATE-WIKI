# poker.js — openPokerUI() (satır 305)

[← poker.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](openPokerUI-2.md)

```javascript
function openPokerUI(c, player, tableId) {
  var lobby = getLobbyData(c);
  var data = getTableData(lobby, tableId);
  
  if (!data) {
    player.send("§cMasa bulunamadı veya kapatıldı!");
    openLobbyUI(c, player);
    return;
  }

  var playerName = player.getName();
  var pIndex = getPlayerIndex(data, playerName);

  var ui = mappet.createUI(c, "poker_handler").background();

  // ARKA PLAN GÖRSELLERİ (Lüks Poker Masası Tasarımı)
  var table = ui.graphics().rx(0.5).ry(0.5).wh(420, 260).anchor(0.5);
  // 1. Dış Ahşap Kenarlık
  table.rect(0, 0, 420, 260, 0xFF2A1408); // Koyu Maun
  table.rect(4, 4, 412, 252, 0xFF422212); // Açık Maun
  table.rect(8, 8, 404, 244, 0xFF1C0D05); // Kenarlık Gölgelendirmesi

  // 2. Altın Hat
  table.rect(10, 10, 400, 240, 0xFFD4AF37);

  // 3. İç Kadife felt
  table.rect(13, 13, 394, 234, 0xFF083318);
  table.rect(18, 18, 384, 224, 0xFF0E4A25);
  table.rect(20, 20, 380, 220, 0xFF125B2E);

  // 4. Kart Bahis Alanı Çerçevesi
  table.rect(85, 50, 250, 85, 0x22000000);
  table.rect(85, 50, 250, 1, 0x44D4AF37);
  table.rect(85, 134, 250, 1, 0x44D4AF37);
  table.rect(85, 50, 1, 85, 0x44D4AF37);
  table.rect(334, 50, 1, 85, 0x44D4AF37);

  // Başlık
  var titleBg = ui.graphics().rx(0.5).ry(0.5, -115).wh(240, 22).anchor(0.5);
  titleBg.rect(0, 0, 240, 22, 0xDD111111);
  titleBg.rect(0, 21, 240, 1, 0xFFD4AF37);

  var title = ui.label("§6♦ §e§lPOKER: " + data.name + " §6♣").labelAnchor(0.5).color(0xFFD700);
  title.rx(0.5).ry(0.5, -115).wh(240, 20).anchor(0.5);

  // BEKLEME ODASI DURUMU
  if (data.state === "waiting") {
    // Durum Göstergesi
```
