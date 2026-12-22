# GravitonCrush.js — analiz

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedef, bakış yönündeki ilk canlıdır; yoksa ilk dolu blok, o da yoksa menzilin sonu alınır. Dalgalar bittikten sonra açılan kraterin blokları kısa süre sonra yerine konur.

## Giriş noktaları
- [main()](main.md): saldırıyı başlatır.
- [kapat()](kapat.md): süren saldırıyı durdurur.

## Ayarlar
- `MENZIL` (`40`): hedef arama menzili (blok)
- `YARICAP` (`12`): yercekimi alaninin yaricapi
- `SARJ_TICK` (`24`): enerji toplanma suresi (1.2 sn)
- `DALGA_SAYISI` (`5`): kac yercekimi dalgasi
- `DALGA_ARALIK` (`12`): dalgalar arasi tick
- `HASAR_DALGA` (`8`): her dalgada hasar
- `HASAR_SON` (`40`): son cokus hasari
- `EZME_HIZI` (`1.6`): dalgada asagi itme gucu
- `CUKUR_R` (`8`): son cokusun cukur yaricapi
- `DERINLIK` (`3`): cukur derinligi (katman)
- `GERI_GELME` (`200`): kirilan bloklar geri gelme suresi (10 sn)

## Dikkat
- Yalnızca `SELF` değişkenindeki oyuncu kullanabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
