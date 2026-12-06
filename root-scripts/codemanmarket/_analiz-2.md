# codemanmarket.js — analiz

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Nasıl çalışır
1. [marketMenusuAc()](marketMenusuAc.md) 416x232 paneli katman katman kurar; yuvalar gerçek butondur ([slotButonu()](slotButonu.md)).
2. Seçili yuva `SECIM`, durum yazısı `DURUM`, ekranda gösterilen ürünün imzası `GORULEN` tablosunda, bellekte durur.
3. Satın almada sırayla denetlenir: ürün ekrandakiyle aynı mı ([imza()](imza.md)), yuva dolu mu, stok var mı, para yetiyor mu ([zumrutSay()](zumrutSay.md)), eşya üretilebildi mi, envanterde yer var mı ([yerVar()](yerVar.md)).
4. Hepsi geçerse önce para düşülür ([zumrutDus()](zumrutDus.md)), sonra eşya verilir, stok bir azaltılıp kayıt yazılır.
5. [itemOlustur()](itemOlustur.md) ürünü tam NBT metninden (`snbt`) `mappet.createItemNBT` ile üretir; yoksa kimlik, adet ve metadan kurar.
6. [guncelle()](guncelle.md) yalnızca değişen katmanları yeniden çizer; menü baştan açılmaz.

## Dikkat
- İmza denetimi yarışı önler: yönetici o sırada yuvayı değiştirdiyse oyuncu görmediği ürünü ya da fiyatı almaz, yeniden bakması istenir.
- Para sayma ve düşme yalnızca ana envanter (0 ile 35) ve sol ele (40) bakar; zırh yuvalarına dokunmaz.
- Para düşülemezse eşya verilmez; sıra bu yüzden "önce öde, sonra ver" biçimindedir.
