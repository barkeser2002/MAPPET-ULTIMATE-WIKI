# amasyalihile.js — analiz

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Her özellik oyuncunun state'inde açık ya da kapalı tutulur. `tick` döngüsü açık özellikleri uygular; her özelliğin kendi zamanlayıcısı vardır, böylece hepsi her tick çalışmaz.

## Giriş noktaları
- [main()](main.md): menüyü açar.
- [boot()](boot.md): oyuncu girişi tetikleyicisi; açık özellikleri yeniden uygular.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tick()](tick.md): açık özellikleri uygulayan döngü.

## Dikkat
- Yalnızca yöneticilere verin; açan kişi uçuş ve hız gibi avantajlar kazanır.

## İlgili rehberler
- [Bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Düzen kutuları: column, row, scroll](../../rehberler/arayuz/duzen-kutulari.md)
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [İksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
