# Mayintarlasi.js

[← Master](../../wiki.md) · Ham kod: [Mayintarlasi.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Mayintarlasi.js)

Tek kişilik mayın tarlası: 10x10 alan, 15 mayın. Boş hücre açılınca komşuları da açılır, mayına basınca oyun biter, mayınsız bütün hücreler açılınca kazanılır. Ödül ya da rekor yoktur.

**Çalıştırma:** `/mp script exec @p Mayintarlasi`. `Flag` düğmesi bayrak kipini açıp kapatır, `New` yeni oyun kurar. Tıklamalar `handler`'a gelir.

**Ayarlar:**

- `COLS`, `ROWS` = 10, 10: alan
- `MINES` = 15: mayın sayısı
- `CELL` = 22: hücre boyutu (piksel)

**Dikkat:**

- `main` tahtayı çizmez: menü boş açılır, tahta ilk tıktan ya da `New`'dan sonra görünür.
- Mayınlar baştan dağıtılır, ilk tık mayına denk gelebilir.
- Oyun oyuncunun state'inde durur, ama menü her açılışta yeni oyun kurar.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [newGrid()](newGrid.md)
- [gridToString()](gridToString.md)
- [stringToGrid()](stringToGrid.md)
- [floodOpen()](floodOpen.md)
- [countOpen()](countOpen.md)
- [countFlags()](countFlags.md)
- [checkWin()](checkWin.md)
- [drawGrid()](drawGrid.md) (2 parça)
- [drawStatus()](drawStatus.md)
- [drawControls()](drawControls.md)
- [main()](main.md)
- [handler()](handler.md) (2 parça)
