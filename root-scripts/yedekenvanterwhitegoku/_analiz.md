# yedekenvanterwhitegoku.js — analiz

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncuya 27 yuvalık bir yedek çanta verir. Menüde üstte çanta, altta oyuncunun envanteri durur; önce kaynak yuva, sonra diğer taraftaki hedef yuva tıklanır. Çantadaki eşyalar oyuncunun kalıcı NBT verisinde saklandığı için ölümde kaybolmaz.

## Giriş noktaları
- [main()](main.md): çantayı açar. Ölü ve izleyici modundaki oyuncuya açmaz ([bagPlayer()](bagPlayer.md)).
- [bagHandler()](bagHandler.md): tıklamalar, miktar kipleri, seçimi kaldırma ve kapatma.

## Ayarlar: `BAG`
- `key`: kaydın adı (`codeman_yedek_envanter_v1`).
- `slots` (27): çanta yuva sayısı.
- `width`, `height`, `slot`, `x`, `bagY`, `inventoryY`: panel ve ızgara ölçüleri.

## Veri
- Çanta: oyuncunun varlık verisindeki `PlayerPersisted` etiketi altında tek bir JSON metni. Anahtar yuva numarası, değer eşyanın tam NBT metnidir ([readBag()](readBag.md)).
- Eşya metne `stack.serialize().getNBTTagCompound()` ile çevrilir ([fingerprint()](fingerprint.md)), geri `mappet.createItemNBT(metin)` ile üretilir ([bagStack()](bagStack.md)).
- Menü durumu (seçili kaynak, miktar kipi, mesaj) geçici bellekte `key + ".ui." + uuid` adıyla durur ([viewKey()](viewKey.md)).
