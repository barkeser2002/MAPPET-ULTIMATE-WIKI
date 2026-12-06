# npcherobrinewhitegoku.js — analiz

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
[sessizbotgokuwhite.js](../sessizbotgokuwhite/index.md) ile aynı NPC birliği sistemidir: dört asker çağırır ve menü, sağ tık ya da sohbet komutuyla yönetir. İki dosya 1018'er satırdır ve işlevleri bire bir aynıdır; nasıl çalıştığı o scriptin [analiz sayfasında](../sessizbotgokuwhite/_analiz.md) anlatılır.

## Farklar
- `CFG.sablon`: burada `herobrine_muhafiz`, diğerinde `CODEMANBOT`. Çağrılan NPC şablonu farklıdır.
- `CFG.hizlar`: burada `[1.20, 1.65, 2.15]`, diğerinde `[1.90, 2.30, 3.10]`. Bu sürümün askerleri daha yavaştır.
- Panel renkleri: burada mavi tonlar, diğerinde kırmızı tonlar.
- Başlık: burada "Herobrine Bot menüsü".

Geri kalan her şey aynıdır: emir kipleri, döngü, hedef seçme, hızlı emir yuvaları, can ve hasar ayarı, sohbet komutları.

## Giriş noktaları
- [main()](main.md): eşyanın sağ tık tetikleyicisi.
- [squadMenu()](squadMenu.md), [targetHandler()](targetHandler.md), [quickHandler()](quickHandler.md), [statsHandler()](statsHandler.md): menü işleyicileri.
- [birlikSohbet()](birlikSohbet.md): sohbet komutları.

## Dikkat
- İki script aynı state anahtarını (`KEY`) kullanır. Aynı sunucuda ikisi birden kuruluysa bir oyuncunun birlik kaydı ortaktır: biriyle çağrılan birlik diğerinin menüsünde de görünür ve iki farklı şablondan asker aynı anda çağrılamaz. Ayrı birlikler isteniyorsa birinde `KEY` değiştirilmelidir.
- Bir sistemi ikinci bir görünümle çoğaltmanın daha sade yolu tek dosya tutup ayarı dışarıdan vermektir; burada fark yalnızca birkaç sabit olduğu için iki kopya yerine tek script ve iki ayar kümesi yeterdi.
