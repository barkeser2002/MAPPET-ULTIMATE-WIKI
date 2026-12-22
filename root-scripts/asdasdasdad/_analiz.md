# asdasdasdad.js — analiz

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Efektler kategorilere ayrılmıştır; hedef, listeden seçilen tek kişi ya da kullanan dışındaki herkestir. "Yakın:20" düğmesi yalnızca oyuncu listesini 20 bloğa göre süzer. Silüet ve takipçi gölge parçacıkla çizilir; konuşan figür, kopyalar ve 303 takibi ise geçici zırh askıları (`armor_stand`) oluşturur. Süren efektler bir listede tutulur ve tek döngüyle yürütülür.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [krAcil()](krAcil.md): bütün oyunculardaki efektleri ve gölgeleri temizler.
- [krTick()](krTick.md): süren efektleri yürüten döngü.
- [krH()](krH.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Dikkat
- Yalnızca `SAHIPLER` listesindekiler açabilir.
- Yanıp sönen görüntüler rahatsız edebilir; oyunculara önceden haber verin.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
