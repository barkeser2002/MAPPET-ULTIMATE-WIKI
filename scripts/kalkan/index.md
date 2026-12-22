# kalkan.js

[← Master](../../wiki.md) · Ham kod: [kalkan.js](../../raw/SUNUCU-SKR%C4%B0PTLER/kalkan.js)

Aç/kapa kalkan. Açıkken 3 blok içindeki canlıları iter, sana doğru gelen mermi gibi nesneleri 1,8 kat hızla geri çevirir. Açılışta ve kapanışta başlık ve ses verir.

**Çalıştırma:** `/mp script exec @p kalkan`; ikinci çalıştırma kapatır.

**Ayarlar:**

- `getEntities(..., 4.0)`: tarama yarıçapı
- `dist < 3.0` ve `1.4`: itme uzaklığı ve gücü
- `-em.x * 1.8`: geri sekme çarpanı
- Dosya başındaki iki `_NAME` değişkeni: itilmeyen oyuncular

**Dikkat:**

- `SHIELD_DURATION` kullanılmıyor; kalkan kapatılana kadar sürer.
- Sunucu yeniden başlarsa döngü durur ama state açık kalır; ilk çalıştırma yalnız kapatır.

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md)
- [isEzoic()](isEzoic.md)
- [isOMNI()](isOMNI.md)
- [isExcluded()](isExcluded.md)
- [toggleShield()](toggleShield.md) (3 parça)
