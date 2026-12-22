# Örnek: Zincir şimşek

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](zincir-simsek-2.md)

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `vurulan` tablosu zincir boyunca aynı nesnedir. Şimşek bir kez vurduğuna dönmez. Zincirin uzunluğunu ise `sira >= AYAR.enCok` denetimi sınırlar.
- Her sıçrama 3 tick sonra çalışır. Hepsi aynı anda çizilseydi göz zinciri değil tek bir ağ görürdü.
- Son noktada sapma 0 verilir, çizgi hedefin tam gövdesinde biter.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Metal zırh giyenlere öncelik ver: `getChestplate().getItem().getId()` içinde `iron` ara.
- Zinciri kullanana döndür: son hedeften oyuncuya bir çizgi çek ve vurulan başına yarım kalp can ver.
- Yağmur yağıyorsa (`isRaining()`) sıçrama mesafesini iki katına çıkar.

## İlgili sayfalar

- [Parçacık çizgisi](../../rehberler/efektler/parcacik-cizgisi.md)
- [Yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md)
- [Güdümlü küreler](gudumlu-kureler.md)
