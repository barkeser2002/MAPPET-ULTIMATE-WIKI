# EBlackJack.js

[← Master](../../wiki.md) · Ham kod: [EBlackJack.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EBlackJack.js)

Tek kişilik yirmi bir. Oyuncu 1000 $ sanal bakiyeyle başlar, 10, 25, 50, 100 ya da tümünü yatırır, `HIT` ile kart çeker, `STAND` ile durur. Krupiye 17'ye kadar çeker. İlk iki kartla 21, bahsin 1,5 katını kazandırır.

**Çalıştırma:** `/mp script exec @p EBlackJack`. Menü düğmeleri `handler`'a gelir. ESC kapatmaz, sağ üstteki çarpı kapatır.

**Dikkat:**

- El, deste ve bakiye oyuncunun state'inde durur, ama `main` her açılışta bakiyeyi 1000'e döndürür. Para markete ya da eşyaya bağlı değildir.
- Bölme ve ikiye katlama yok. İlk elde 21 gelirse krupiyede de 21 olması beraberlik sayılmaz.
- Bakiye biterse bahis konamaz; menüyü yeniden açmak gerekir.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [_desteCraft()](_desteCraft.md)
- [_karistir()](_karistir.md)
- [_kartDeger()](_kartDeger.md)
- [_kartSembol()](_kartSembol.md)
- [_kartIsim()](_kartIsim.md)
- [_kartRenk()](_kartRenk.md)
- [_elPuani()](_elPuani.md)
- [_ds()](_ds.md)
- [_sd()](_sd.md)
- [_kartCiz()](_kartCiz.md)
- [_ekranCiz()](_ekranCiz.md) (2 parça)
- [main()](main.md) (2 parça)
- [handler()](handler.md) (3 parça)
- [_bitisKontrol()](_bitisKontrol.md) (2 parça)
