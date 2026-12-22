# kilikdegistirme.js

[← Master](../../wiki.md) · Ham kod: [kilikdegistirme.js](../../raw/kilikdegistirme.js)

[KilikDegistirflex](../../scripts/KilikDegistirflex/index.md) menüsünün yeni sürümü: oyuncu morph'u kopyalama ve adresten skin uygulama aynı. Fark: kodda yazılı tek bir oyuncu listede görünmez, morph'u kopyalanamaz ve o oyuncu menüyü açamaz.

**Çalıştırma:** `/mp script exec @p kilikdegistirme`.

**Ayarlar:**

- `main` ve `handler` içindeki ad denetimleri: korunan oyuncu (küçük harfle yaz)

**Dikkat:**

- Seçim ve adres `mappet.set` ile sunucu genelinde tutulur; menüyü iki kişi aynı anda kullanırsa seçimler karışır.

Mappet API: `createUI`, `set`, `createMorph`, `toNBT`, `get`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md)
- [handler()](handler.md) (2 parça)
