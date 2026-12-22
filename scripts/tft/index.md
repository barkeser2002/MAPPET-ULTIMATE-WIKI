# tft.js

[← Master](../../wiki.md) · Ham kod: [tft.js](../../raw/SUNUCU-SKR%C4%B0PTLER/tft.js)

[Hologram](../Hologram/index.md) ile aynı kodun satırlara bölünmüş hâli: morph'un skiniyle, oyuncunun durduğu yerde 15 saniye (300 tick) kalan bir görüntü bırakır.

**Çalıştırma:** Morph giyiliyken çalıştır: `/mp script exec @p tft`.

**Ayarlar:**

- `/mp morph add world 300`: görüntünün süresi (tick)

**Dikkat:**

- Değişken adları okunmaz hâlde (karıştırılmış kod); yalnız durağan okumayla çözüldü.
- Skin adının sonuna fazladan `:` ekliyor; skin bu yüzden bulunamayabilir.
- Morph yoksa ya da morph'un skin alanı yoksa hata verir.

## Parçalar
- [main()](main.md)
- [_0x4243()](_0x4243.md)
- [_0x3c53()](_0x3c53.md)
