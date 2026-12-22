# TelekineziByPolat.js — analiz

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef yakalanınca yer çekimi kapatılır ve bakılan noktaya doğru hareket ettirilir. Çevresinde on farklı parçacık türünden oluşan animasyon döner. Tekrar çalıştırınca hedef bırakılır.

## Giriş noktaları
- [main()](main.md): hedefi yakalar ya da bırakır.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `TELEKINEZI_MENZIL` (`20`): hedef kilitleme ve kontrol mesafesi (blok)
- `TELEKINEZI_ACI_ESIGI` (`15`): derece - crosshair'e ne kadar yakin olmali
- `TELEKINEZI_ARALIK` (`-1`): kac tick'te bir hedef guncellensin
- `PARTIKUL` (`true`): false: butun partikul efektleri kapanir
- `SES` (`true`): false: efekt sesleri kapanir
- `EFEKT_ARALIK` (`2`): isin + halkalar her kac adimda bir cizilsin (1 = her adim, daha agir)
- `BENDEN_PARTIKUL` (`false`): false: bizden (el/isin baslangici) partikul cikmaz, sadece hedefte gorunur
- `ISIN_NOKTA` (`24`): isinda en fazla kac kirmizi nokta
- `KIRMIZI` (`[1.0, 0.05, 0.05]`): ana kirmizi: R, G, B (0-1; R sifir olmasin)
- `KOYU_KIRMIZI` (`[0.55, 0.02, 0.02]`): iz / gölge tonu
- `PARLAK` (`[1.0, 1.0, 1.0]`): BEYAZ (vurgu, kometlerin basi, patlama cekirdegi)
- `PEMBE` (`[1.0, 0.55, 0.55]`): acik kirmizi / pembe gecis tonu
- `CESITLI` (`true`): 10 farkli partikul turu
- `BEYAZ_KIVILCIM` (`true`): endRod (beyaz parlayan kivilcim) efekti

## Dikkat
- Bırakınca yer çekimi, süren döngünün bir sonraki tick'inde geri açılır.

## İlgili rehberler
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Bakılan varlığı bulma: rayTrace](../../rehberler/hedefleme/bakilan-varlik.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
