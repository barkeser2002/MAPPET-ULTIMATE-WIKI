// --- POKER MULTI-TABLE LOBBY SYSTEM ---

// Lobi verilerini sunucu durumundan çeker (Multi-table yapısı için)
function getLobbyData(c) {
  var states = c.getServer().getStates();
  if (!states.has("poker_lobby")) {
    // Varsayılan boş lobi yapısı
    return {
      tables: [] // Aktif masalar listesi
    };
  }
  return JSON.parse(states.getString("poker_lobby"));
}

// Lobi verilerini sunucuya kaydeder
function saveLobbyData(c, data) {
  c.getServer().getStates().setString("poker_lobby", JSON.stringify(data));
}

// Lobi içinden ID'sine göre masa verilerini bulur
function getTableData(lobby, tableId) {
  for (var i = 0; i < lobby.tables.length; i++) {
    if (lobby.tables[i].id === tableId) {
      return lobby.tables[i];
    }
  }
  return null;
}

// Oyuncunun şu anda hangi masada olduğunu bulur
function getPlayerTableId(lobby, playerName) {
  for (var i = 0; i < lobby.tables.length; i++) {
    var table = lobby.tables[i];
    for (var j = 0; j < table.players.length; j++) {
      if (table.players[j].name === playerName) {
        return table.id;
      }
    }
  }
  return null;
}

// Oyuncunun masa içerisindeki indexini bulur
function getPlayerIndex(table, playerName) {
  for (var i = 0; i < table.players.length; i++) {
    if (table.players[i].name === playerName) return i;
  }
  return -1;
}

// 52'lik deste oluşturur ve karıştırır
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

// Kartları görsel olarak kutulu ve renkli formatlar
function formatCard(card) {
  if (!card) return "§7[ - ]";
  var suit = card.charAt(card.length - 1);
  var rank = card.substring(0, card.length - 1);
  var isRed = (suit === "♥" || suit === "♦");
  var cSuit = isRed ? "§c" + suit : "§8" + suit;
  var cRank = isRed ? "§c§l" + rank : "§f§l" + rank;
  return "§f[ " + cRank + " " + cSuit + " §f]";
}

// Oyuncunun 4. seviye OP (Operator) yetkisi olup olmadığını kontrol eder
function isPlayerOP(player) {
  if (player === null) return false;
  try {
    return player.getMinecraftPlayer().canUseCommand(4, "");
  } catch (e) {
    try {
      return player.isOP();
    } catch (err) {
      return false;
    }
  }
}

// Kartları piksel art olarak görsel çizdirir (Masa üstünde beyaz kart ve renkli simgeler)
function drawCardComponent(ui, cardStr, rxRatio, ryRatio, xOffset, yOffset) {
  // Card base (width 28, height 38, centered)
  var cardBg = ui.graphics().rx(rxRatio, xOffset).ry(ryRatio, yOffset).wh(28, 38).anchor(0.5);
  // White card background
  cardBg.rect(0, 0, 28, 38, 0xFFFDFDFD); 
  // Dark gray border
  cardBg.rect(0, 0, 28, 1, 0xFF777777);
  cardBg.rect(0, 37, 28, 1, 0xFF777777);
  cardBg.rect(0, 0, 1, 38, 0xFF777777);
  cardBg.rect(27, 0, 1, 38, 0xFF777777);

  if (!cardStr) {
    // Red/blue back pattern for face-down cards
    cardBg.rect(2, 2, 24, 34, 0xFF990000);
    cardBg.rect(4, 4, 20, 30, 0xFFD4AF37);
    cardBg.rect(6, 6, 16, 26, 0xFF990000);
    return;
  }

  var suit = cardStr.charAt(cardStr.length - 1);
  var rank = cardStr.substring(0, cardStr.length - 1);
  var isRed = (suit === "♥" || suit === "♦");
  var colorCode = isRed ? "§c" : "§0";

  // Rank text directly inside cardBg
  cardBg.text(colorCode + rank, 2, 2, 0xFFFFFFFF);

  // Suit text directly inside cardBg at bottom-right
  cardBg.text(colorCode + suit, 14, 23, 12, 12, 0xFFFFFFFF, 0.5, 0.5);
}

// Lobi için otomatik ekran yenileme tetikleyicisi
function scheduleLobbyRefresh(c, playerName) {
  c.scheduleScript(40, function (context) {
    var p = context.getServer().getPlayer(playerName);
    if (p !== null) {
      var uiContext = p.getUIContext();
      if (uiContext !== null && !uiContext.isClosed()) {
        var lobby = getLobbyData(context);
        var activeTableId = getPlayerTableId(lobby, playerName);
        if (activeTableId === null) {
          var pStates = p.getStates();
          pStates.setNumber("refresh_active", Date.now());
          openLobbyUI(context, p);
          scheduleLobbyRefresh(context, playerName);
        }
      } else {
        p.getStates().reset("refresh_active");
      }
    }
  });
}

// Masa için otomatik ekran yenileme tetikleyicisi
function schedulePokerRefresh(c, playerName, tableId) {
  c.scheduleScript(40, function (context) {
    var p = context.getServer().getPlayer(playerName);
    if (p !== null) {
      var uiContext = p.getUIContext();
      if (uiContext !== null && !uiContext.isClosed()) {
        var lobby = getLobbyData(context);
        var activeTable = getTableData(lobby, tableId);
        if (activeTable !== null) {
          var pStates = p.getStates();
          pStates.setNumber("refresh_active", Date.now());
          openPokerUI(context, p, tableId);
          schedulePokerRefresh(context, playerName, tableId);
        }
      } else {
        p.getStates().reset("refresh_active");
      }
    }
  });
}

// Masadaki tüm oyuncuların ekranını günceller
function refreshTablePlayers(c, tableId) {
  var lobby = getLobbyData(c);
  var table = getTableData(lobby, tableId);
  if (!table) return;
  for (var j = 0; j < table.players.length; j++) {
    var targetName = table.players[j].name;
    var targetPlayer = c.getServer().getPlayer(targetName);
    if (targetPlayer) {
      openPokerUI(c, targetPlayer, tableId);
    }
  }
}

// --- ANA GİRİŞ NOKTASI ---

function main(c) {
  var player = c.getSubject();
  if (player === null || !player.isPlayer()) return;

  openLobbyUI(c, player);
}

// --- 1. LOBİ UI EKRANI ---

function openLobbyUI(c, player) {
  var lobby = getLobbyData(c);
  var playerName = player.getName();

  // Eğer oyuncu zaten aktif bir masadaysa, direkt masayı aç (Reconnection desteği)
  var activeTableId = getPlayerTableId(lobby, playerName);
  if (activeTableId !== null) {
    openPokerUI(c, player, activeTableId);
    return;
  }

  var ui = mappet.createUI(c, "poker_handler").background();

  // LOBİ PANELİ ARKA PLANI
  var bg = ui.graphics().rxy(0.5, 0.5).wh(340, 240).anchor(0.5);
  // Ahşap dış kenar ve altın çerçeve
  bg.rect(0, 0, 340, 240, 0xFF2A1408); // Koyu Maun Ahşap
  bg.rect(4, 4, 332, 232, 0xFF422212); // Açık Maun
  bg.rect(8, 8, 324, 224, 0xFFD4AF37); // Altın Şerit Çerçeve
  bg.rect(10, 10, 320, 220, 0xFF141F18); // Koyu şık panel zemini

  // Masa Listesi Kapsayıcı Panel
  bg.rect(20, 45, 300, 135, 0x33000000); 
  bg.rect(20, 45, 300, 1, 0x44D4AF37);
  bg.rect(20, 180, 300, 1, 0x44D4AF37);

  // Başlık HUD
  var titleBg = ui.graphics().rx(0.5).ry(0.5, -100).wh(200, 22).anchor(0.5);
  titleBg.rect(0, 0, 200, 22, 0xDD111111);
  titleBg.rect(0, 21, 200, 1, 0xFFD4AF37);

  var title = ui.label("§6♦ §e§lPOKER OYUN LOBİSİ §6♣").labelAnchor(0.5).color(0xFFD700);
  title.rx(0.5).ry(0.5, -100).wh(200, 20).anchor(0.5);

  // Aktif Masaları Listele
  var activeTablesCount = lobby.tables.length;

  if (activeTablesCount === 0) {
    var noTableLbl = ui.label("§7Şu anda aktif masa bulunmamaktadır.").labelAnchor(0.5);
    noTableLbl.rx(0.5).ry(0.5, -10).wh(250, 20).anchor(0.5);
  } else {
    // Arayüze en fazla 5 masa sığdırıyoruz
    var limit = Math.min(activeTablesCount, 5);
    for (var i = 0; i < limit; i++) {
      var table = lobby.tables[i];
      var rowYOffset = -50 + i * 24;

      // Satır Arka Planı
      var rowBg = ui.graphics().rx(0.5).ry(0.5, rowYOffset).wh(280, 18).anchor(0.5);
      rowBg.rect(0, 0, 280, 18, 0x55000000);
      rowBg.rect(0, 17, 280, 1, 0x22FFFFFF);

      // Masa Adı ve Kurucu (Doğrudan rowBg üzerine çizilir)
      var tableNameStr = "§e" + table.name + " §7(" + table.host + ")";
      rowBg.text(tableNameStr, 8, 5, 0xFFFFFFFF);

      // Doluluk ve Durum (Doğrudan rowBg üzerine çizilir)
      var statusStr = "§a" + table.players.length + "/6 §7| " + (table.state === "waiting" ? "§aBekliyor" : "§cOynanıyor");
      rowBg.text(statusStr, 125, 5, 0xFFFFFFFF);

      // Katıl / İzle Butonu
      var joinBtnText = (table.state === "waiting") ? "§aKatıl" : "§bİzle";
      var btnJoin = ui.button(joinBtnText).id("lobby_join_" + table.id);
      btnJoin.rx(0.5, 75).ry(0.5, rowYOffset).wh(35, 14).anchor(0.5);

      // Yönetici/Kurucu Kapat Butonu
      var isAdmin = isPlayerOP(player);
      if (table.host === playerName || isAdmin) {
        var btnClose = ui.button("§cKapat").id("lobby_close_" + table.id);
        btnClose.rx(0.5, 115).ry(0.5, rowYOffset).wh(32, 14).anchor(0.5);
      }
    }
  }

  // Alt Menü Butonları (Adminlere özel Tümünü Sil butonu ile birlikte)
  if (isPlayerOP(player)) {
    var btnCreate = ui.button("§6§lYeni Masa").id("lobby_create");
    btnCreate.rx(0.5, -85).ry(0.5, 92).wh(80, 20).anchor(0.5);

    var btnRefresh = ui.button("§7§lYenile").id("lobby_refresh");
    btnRefresh.rx(0.5, 0).ry(0.5, 92).wh(65, 20).anchor(0.5);

    var btnCancelAll = ui.button("§c§lTümünü Sil").id("lobby_cancel_all");
    btnCancelAll.rx(0.5, 85).ry(0.5, 92).wh(80, 20).anchor(0.5);
  } else {
    var btnCreate = ui.button("§6§lYeni Masa Oluştur").id("lobby_create");
    btnCreate.rx(0.5, -45).ry(0.5, 92).wh(110, 20).anchor(0.5);

    var btnRefresh = ui.button("§7§lYenile").id("lobby_refresh");
    btnRefresh.rx(0.5, 55).ry(0.5, 92).wh(60, 20).anchor(0.5);
  }

  var pStates = player.getStates();
  pStates.setNumber("programmatic_open", 1);
  player.openUI(ui, true);

  // Otomatik yenileme tetikle
  var now = Date.now();
  if (!pStates.has("refresh_active") || pStates.getNumber("refresh_active") < now - 3000) {
    pStates.setNumber("refresh_active", now);
    scheduleLobbyRefresh(c, playerName);
  }
}

// --- 2. OYUN MASASI UI EKRANI ---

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

// --- 3. EVENT HANDLER ---

function poker_handler(c) {
  var player = c.getSubject();
  var playerName = player.getName();
  var uiContext = player.getUIContext();
  if (uiContext === null) {
    return;
  }
  
  var lobby = getLobbyData(c);

  // EKRAN KAPATILDI/ESC YAPILDI (Temizlik)
  if (uiContext.isClosed()) {
    var pStates = player.getStates();
    if (pStates.has("programmatic_open")) {
      pStates.reset("programmatic_open");
      return;
    }

    var tableId = getPlayerTableId(lobby, playerName);
    if (tableId) {
      var table = getTableData(lobby, tableId);
      if (table) {
        var pIndex = getPlayerIndex(table, playerName);
        if (pIndex !== -1) {
          table.players.splice(pIndex, 1);
          
          if (table.host === playerName) {
            if (table.players.length > 0) {
              table.host = table.players[0].name;
            } else {
              table.host = "";
            }
          }
          
          if (table.players.length === 0) {
            for (var i = 0; i < lobby.tables.length; i++) {
              if (lobby.tables[i].id === tableId) {
                lobby.tables.splice(i, 1);
                break;
              }
            }
          }
          
          c.send("§c" + playerName + " poker masasından ayrıldı!");
          saveLobbyData(c, lobby);
          refreshTablePlayers(c, tableId);
        }
      }
    }
    pStates.reset("refresh_active");
    return;
  }

  var lastAction = uiContext.getLast();
  var uiData = uiContext.getData();

  // --- LOBİ YÖNETİMİ AKSİYONLARI ---

  // LOBİ YENİLE
  if (lastAction === "lobby_refresh") {
    openLobbyUI(c, player);
    return;
  }

  // YENİ MASA OLUŞTUR
  if (lastAction === "lobby_create") {
    var newId = "t_" + new Date().getTime();
    var tableNum = lobby.tables.length + 1;
    var newTable = {
      id: newId,
      name: "Masa #" + tableNum,
      state: "waiting",
      players: [{
        name: playerName,
        cards: [],
        bet: 0,
        folded: false,
        money: 1000
      }],
      community_cards: [],
      deck: [],
      pot: 0,
      turn_index: 0,
      host: playerName
    };
    lobby.tables.push(newTable);
    saveLobbyData(c, lobby);
    c.send("§a" + playerName + " yeni bir poker masası oluşturdu!");
    openPokerUI(c, player, newId);
    return;
  }

  // LOBİ TÜM MASALARI SİL (OP Admin yetkisi)
  if (lastAction === "lobby_cancel_all") {
    if (isPlayerOP(player)) {
      lobby.tables = [];
      saveLobbyData(c, lobby);
      c.send("§cTüm aktif poker masaları sunucu yöneticisi " + playerName + " tarafından silindi!");
      openLobbyUI(c, player);
    }
    return;
  }

  // LOBİ KATIL/İZLE
  if (lastAction.indexOf("lobby_join_") === 0) {
    var targetId = lastAction.replace("lobby_join_", "");
    var table = getTableData(lobby, targetId);
    if (table) {
      var pIndex = getPlayerIndex(table, playerName);
      if (pIndex === -1) {
        if (table.state === "waiting") {
          if (table.players.length < 6) {
            table.players.push({
              name: playerName,
              cards: [],
              bet: 0,
              folded: false,
              money: 1000
            });
            c.send("§a" + playerName + " §e" + table.name + "§a poker masasına katıldı!");
            saveLobbyData(c, lobby);
            refreshTablePlayers(c, targetId);
          } else {
            player.send("§cMasa dolu!");
            return;
          }
        } else {
          player.send("§bMasa izleyici olarak izleniyor...");
        }
      }
      openPokerUI(c, player, targetId);
    }
    return;
  }

  // LOBİ MASA KAPAT (Lobi listesinden direkt silme)
  if (lastAction.indexOf("lobby_close_") === 0) {
    var targetId = lastAction.replace("lobby_close_", "");
    var tableIndex = -1;
    for (var i = 0; i < lobby.tables.length; i++) {
      if (lobby.tables[i].id === targetId) {
        tableIndex = i;
        break;
      }
    }
    if (tableIndex !== -1) {
      var table = lobby.tables[tableIndex];
      if (table.host === playerName || isPlayerOP(player)) {
        lobby.tables.splice(tableIndex, 1);
        saveLobbyData(c, lobby);
        c.send("§c" + table.name + " poker masası kapatıldı!");
        openLobbyUI(c, player);
      }
    }
    return;
  }

  // --- OYUN MASASI AKSİYONLARI ---
  
  var tableId = getPlayerTableId(lobby, playerName);
  
  // Eğer oyuncu herhangi bir masada kayıtlı değilse, masayı kapat tuşuyla atıldıysa vs. lobiye at
  if (!tableId) {
    // Ancak eğer butona basılan aksiyon "btn_leave" veya "btn_close" ise yine lobi ekranını aç
    if (lastAction === "btn_leave" || lastAction === "btn_close") {
      openLobbyUI(c, player);
    } else {
      openLobbyUI(c, player);
    }
    return;
  }

  var table = getTableData(lobby, tableId);
  if (!table) {
    openLobbyUI(c, player);
    return;
  }

  // EKRANI YENİLE
  if (lastAction === "btn_refresh") {
    openPokerUI(c, player, tableId);
    return;
  }

  // MASADAN AYRIL / LOBİYE DÖN
  if (lastAction === "btn_leave") {
    var pIndex = getPlayerIndex(table, playerName);
    if (pIndex !== -1) {
      table.players.splice(pIndex, 1); // Oyuncuyu listeden çıkar
      
      // Eğer ayrılan kişi host ise, yeni host masadaki ilk oyuncu olur
      if (table.host === playerName) {
        if (table.players.length > 0) {
          table.host = table.players[0].name;
        } else {
          table.host = "";
        }
      }
      
      // Eğer masada hiç oyuncu kalmadıysa masayı tamamen sil
      if (table.players.length === 0) {
        for (var i = 0; i < lobby.tables.length; i++) {
          if (lobby.tables[i].id === tableId) {
            lobby.tables.splice(i, 1);
            break;
          }
        }
      }
      
      c.send("§c" + playerName + " poker masasından ayrıldı!");
      saveLobbyData(c, lobby);
      refreshTablePlayers(c, tableId);
    }
    openLobbyUI(c, player);
    return;
  }

  // MASAYI KAPAT (Masadan tetiklenen)
  if (lastAction === "btn_close") {
    if (table.host === playerName || isPlayerOP(player)) {
      for (var i = 0; i < lobby.tables.length; i++) {
        if (lobby.tables[i].id === tableId) {
          lobby.tables.splice(i, 1);
          break;
        }
      }
      c.send("§c" + table.name + " poker masası kapatıldı!");
      saveLobbyData(c, lobby);
      openLobbyUI(c, player);
    }
    return;
  }

  // OYUNU BAŞLAT
  if (lastAction === "btn_start") {
    if (table.host === playerName && table.players.length >= 1) {
      table.state = "playing";
      table.deck = generateDeck();
      table.community_cards = [];
      table.pot = 0;
      table.turn_index = 0;

      // Her oyuncuya kart dağıt
      for (var i = 0; i < table.players.length; i++) {
        table.players[i].cards = [table.deck.pop(), table.deck.pop()];
        table.players[i].bet = 0;
        table.players[i].folded = false;
      }
      c.executeCommand(
        "/say §aPoker oyunu " + playerName + " tarafından " + table.name + " masasında başlatıldı!"
      );
      saveLobbyData(c, lobby);
      refreshTablePlayers(c, tableId);
    }
    return;
  }

  // YERE KART AÇ
  if (lastAction === "btn_stage") {
    if (table.host === playerName && table.state === "playing") {
      if (table.community_cards.length === 0) {
        // Flop
        table.community_cards.push(table.deck.pop());
        table.community_cards.push(table.deck.pop());
        table.community_cards.push(table.deck.pop());
      } else if (table.community_cards.length === 3 || table.community_cards.length === 4) {
        // Turn veya River
        table.community_cards.push(table.deck.pop());
      } else {
        player.send("§cTüm kartlar zaten açık!");
      }
      saveLobbyData(c, lobby);
      refreshTablePlayers(c, tableId);
    }
    return;
  }

  // OYUNU SIFIRLA (El Sonu)
  if (lastAction === "btn_reset") {
    if (table.host === playerName) {
      table.state = "waiting";
      table.community_cards = [];
      table.pot = 0;
      for (var i = 0; i < table.players.length; i++) {
        table.players[i].cards = [];
        table.players[i].bet = 0;
        table.players[i].folded = false;
      }
      c.executeCommand(
        "/say §eEl sona erdi. " + table.name + " yeni el için bekliyor."
      );
      saveLobbyData(c, lobby);
      refreshTablePlayers(c, tableId);
    }
    return;
  }

  // BAHİS / GÖRME
  if (lastAction === "btn_bet") {
    if (table.state === "playing" && table.players[table.turn_index].name === playerName) {
      var betAmount = uiData.getDouble("bet_input");
      var pIndex = getPlayerIndex(table, playerName);

      if (betAmount <= table.players[pIndex].money) {
        table.players[pIndex].money -= betAmount;
        table.players[pIndex].bet += betAmount;
        table.pot += betAmount;

        c.executeCommand(
          "/say §a" + playerName + " §f$" + betAmount + " §abahis yaptı/gördü."
        );

        passTurn(table);
        saveLobbyData(c, lobby);
        refreshTablePlayers(c, tableId);
      } else {
        player.send("§cYeterli paran yok!");
      }
    }
    return;
  }

  // ÇEKİLME (FOLD)
  if (lastAction === "btn_fold") {
    if (table.state === "playing" && table.players[table.turn_index].name === playerName) {
      var pIndex = getPlayerIndex(table, playerName);
      table.players[pIndex].folded = true;

      c.executeCommand("/say §c" + playerName + " çekildi (Fold).");

      passTurn(table);
      saveLobbyData(c, lobby);
      refreshTablePlayers(c, tableId);
    }
    return;
  }
}

// Sırayı bir sonraki çekilmemiş oyuncuya geçirir
function passTurn(table) {
  var maxLoop = table.players.length;
  for (var i = 0; i < maxLoop; i++) {
    table.turn_index++;
    if (table.turn_index >= table.players.length) {
      table.turn_index = 0;
    }
    if (!table.players[table.turn_index].folded) {
      break;
    }
  }
}