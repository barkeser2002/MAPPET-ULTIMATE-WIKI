# RootKidHesabcal.js

[← Master](../../wiki.md) · Ham kod: [RootKidHesabcal.js](../../raw/SUNUCU-SKR%C4%B0PTLER/RootKidHesabcal.js)

Çalıştıranı seyirci kipine alır, kodda adı yazılı oyuncunun yanına ışınlar ve kendi morph'unu o oyuncuya giydirir. Çalıştırana `stalking` state'i yazılır.

**Çalıştırma:** `/mp script exec @p RootKidHesabcal`. Bitirmek için [RootkidHesabcaldur](../RootkidHesabcaldur/index.md).

**Ayarlar:**

- `getPlayer(...)` ve komutlardaki ad: izlenen oyuncu

**Dikkat:**

- Saniyede bir ışınlama `executeRepeatingCommand` ile kurulmuş; bu yöntem yalnız mob türü varlıkta işler, oyuncuda bir şey yapmaz. Işınlanma bir kez olur.
- Hedefin önceki morph'u saklanmaz.

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md)
