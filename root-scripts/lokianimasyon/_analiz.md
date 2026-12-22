# lokianimasyon.js — analiz

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Duruma göre (bekleme, yürüme, koşma, eğilme, uçma) poz seçilir ve pozlar arasında yumuşak geçiş yapılır. Skin ve morph ayarları korunur.

## Giriş noktaları
- [main()](main.md): paketi açar ya da kapatır.
- [animTest()](animTest.md): pozları tek tek denemek içindir.

## Ayarlar
Dosyada açıklamalı 32 ayar var; ilk 14 tanesi:
- `ADIM_TICK` (`1`): Animasyon güncelleme sıklığı (tick). 1 = en akıcı. Sunucu yavaşlarsa 2 yap
- `GECIS_TICK` (`8`): Bir animasyondan diğerine yumuşak geçiş süresi (tick)
- `TABAN_IDLE` (`false`): true: beklerken karakterin KENDİ kol pozu korunur (false: Loki'nin kendi duruşu)
- `HIZLI_KOLLAR` (`"geri"`): Hızlı uçuşta kollar: "geri" (yanda, jet gibi) veya "ileri" (süpermen)
- `HOVER_ESIK` (`0.05`): Uçarken bu hızın altı = havada asılı
- `KOSU_ESIK` (`0.25`): Yerde bu hızın üstü = koşu (Sprint basılıysa zaten koşu)
- `HIZLI_ESIK` (`0.62`): Uçarken bu hızın üstü (veya sprint) = hızlı uçuş
- `YUKSELIS_ESIK` (`0.28`): Yukarı bu hızdan hızlıysa = yükseliş
- `DALIS_ESIK` (`0.28`): Aşağı bu hızdan hızlıysa = dalış
- `SLAM_ESIK` (`0.40`): Yere bu hızla (veya daha hızlı) inerse = SİHİRLİ İNİŞ (kopyalar + selam)
- `SLAM_YUKSELIS_GEREK` (`false`): true: sadece hızla yükselip sonra çakılırsan sihirli iniş sayılır
- `KALKIS_TICK` (`14`): Uçmaya başlarken kalkış animasyonu süresi
- `INIS_TICK` (`10`): Yumuşak iniş süresi
- `SLAM_TICK` (`46`): Sihirli iniş animasyonunun süresi (2.3 sn)

## Dikkat
- Yeniden yazılmış sürümü: [lokipaket](../lokipaket/index.md).

## İlgili rehberler
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
