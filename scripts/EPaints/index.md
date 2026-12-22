# EPaints.js

[← Master](../../wiki.md) · Ham kod: [EPaints.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EPaints.js)

Tek kişilik çizim tahtası: 520x340 tuval, kalem, silgi, temizleme, dört fırça boyu (2, 5, 8, 12 piksel) ve 11 renk. Resim kaydedilmez, menü kapanınca silinir.

**Çalıştırma:** `/mp script exec @p EPaints`. Menü olayları `EPaint` fonksiyonuna gelir.

**Ayarlar:**

- `CW`, `CH` = 520, 340: tuval boyutu
- `COLORS`: renk listesi

**Dikkat:**

- Sürükleyerek çizilmez. Her tık, bir önceki tıka düz çizgiyle bağlanır; ayrı bir çizgi başlatmak için tuvali temizlemek gerekir.
- Renk paleti ekrana hiç çizilmiyor; renk, tuvalin alt kenarındaki görünmez bir şeride tıklanarak seçilir.
- Tıklama alanı tuvalden yüksek olduğu için çizim imlecin yaklaşık 41 piksel altına düşer.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [brushSize()](brushSize.md)
- [main()](main.md) (2 parça)
- [EPaint()](EPaint.md) (2 parça)
