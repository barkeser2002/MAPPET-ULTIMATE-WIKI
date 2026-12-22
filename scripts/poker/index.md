# poker.js

[← Master](../../wiki.md) · Ham kod: [poker.js](../../raw/SUNUCU-SKR%C4%B0PTLER/poker.js)

Çok masalı poker lobisi. Masa 6 kişiliktir, giren 1000 $ sanal parayla başlar. Kurucu eli başlatır, ikişer kart dağıtılır, sırası gelen bahis koyar ya da çekilir, yerdeki 5 kartı kurucu açar. El başlamışsa sonradan gelen yalnız izler.

**Çalıştırma:** `/mp script exec @p poker`. Menü olayları `poker_handler`'a gelir. Ekran 2 saniyede bir yenilenir.

**Dikkat:**

- Kazananı bulan kod yok. `Oyunu Sıfırla` ortadaki parayı siler, kimseye vermez; bahis eşitleme zorunluluğu da yoktur.
- Masalar sunucu state'inde (`poker_lobby`) durur. Menüyü ESC ile kapatan masadan düşer, dönünce 1000 $ ile başlar.
- Yenilemede bahis kutusu 50'ye döner. El sürerken biri ayrılırsa sıra düzeltilmez ve masa ekranı hata verebilir.

Mappet API: `createUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [getLobbyData()](getLobbyData.md)
- [saveLobbyData()](saveLobbyData.md)
- [getTableData()](getTableData.md)
- [getPlayerTableId()](getPlayerTableId.md)
- [getPlayerIndex()](getPlayerIndex.md)
- [generateDeck()](generateDeck.md)
- [formatCard()](formatCard.md)
- [isPlayerOP()](isPlayerOP.md)
- [drawCardComponent()](drawCardComponent.md)
- [scheduleLobbyRefresh()](scheduleLobbyRefresh.md)
- [schedulePokerRefresh()](schedulePokerRefresh.md)
- [refreshTablePlayers()](refreshTablePlayers.md)
- [main()](main.md)
- [openLobbyUI()](openLobbyUI.md) (3 parça)
- [openPokerUI()](openPokerUI.md) (6 parça)
- [poker_handler()](poker_handler.md) (6 parça)
- [passTurn()](passTurn.md)
