# poker.js

[← Master](../../wiki.md) · Ham kod: [poker.js](../../raw/SUNUCU-SKR%C4%B0PTLER/poker.js)

--- POKER MULTI-TABLE LOBBY SYSTEM --- Lobi verilerini sunucu durumundan çeker (Multi-table yapısı için) function getLobbyData(c) { var states = c.getServer().getStates(); if (!states.has("poker_lobby")) { Varsayılan boş lobi yapısı return 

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
