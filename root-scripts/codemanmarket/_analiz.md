# codemanmarket.js — analiz

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_analiz-2.md)

## Ne yapar
"Gece Pazarı": 10 yuvalı, stoklu bir eşya dükkânı. Oyuncu yuvayı seçer, fiyatını görür ve envanterindeki para eşyasıyla satın alır. Ürünleri [codemanmarketyonetimpaneli.js](../codemanmarketyonetimpaneli/index.md) düzenler; iki script aynı kaydı paylaşır.

## Giriş noktaları
- [main()](main.md): dükkânı açar.
- [marketHandler()](marketHandler.md): yuva seçimi, satın alma ve kapatma.

## Ayarlar: `MARKET_CFG`
- `kayitAnahtari`: verinin durduğu sunucu state anahtarı (`kanli_orman_market_v1`). Yönetim panelindekiyle aynı olmalı.
- `slotSayisi` (10), `varsayilanStok` (3).
- `zumrutId`: para olarak sayılan eşyanın kimliği. Arayüzde "zümrüt" yazar ama dosyadaki değer `minecraft:diamond`.

## Veri
Tek bir JSON metni: `{ slotlar: [ { slot, dolu, fiyat, stok, id, ad, adet, meta, nbt, snbt } ] }`. [veriOku()](veriOku.md) her yuvayı [slotNormalize()](slotNormalize.md) ile sınırlara çeker (fiyat 1 ile 999999 arası, stok en az 0); bozuk kayıt boş yuva sayılır.
