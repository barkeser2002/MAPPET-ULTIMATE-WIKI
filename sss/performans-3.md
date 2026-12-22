# SSS: Performans ve takılma

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](performans-2.md) · [sonraki](performans-4.md)

## Parçacıklar oyunu kastırıyor

- Çağrı sayısını azalt, `n` değerini büyüt. `n` 30 olan tek çağrı tek pakettir; 30 ayrı çağrı 30 paket eder ve her biri yakındaki her oyuncuya gider.
- Daireyi 100 noktayla değil 24 noktayla çiz ve her turda biraz döndür; göz aradaki boşluğu doldurur.
- İkinci argümanı `false` ver: parçacık 32 blok ötesine yollanmaz.
- `hugeexplosion` gibi büyük parçacıklar oyuncunun ekranında ağırdır; tek tane yeter.

## State'e çok yazmak yavaşlatır mı?

Tek bir sayı yazmak ucuzdur. Yazılan değer önce bellekte durur, diske her çağrıda değil oyun kaydedilirken gider. Pahalı olan, içinde yüzlerce kayıt bulunan bir JSON'u her turda okuyup çözüp yeniden yazmaktır ([büyük veri](../rehberler/sistemler/buyuk-veri.md)).

Bu davranışın öbür yüzü: sunucu çökerse son kaydetmeden sonra yazılanlar kaybolabilir.

Sık değişen geçici değeri (kombo, hareket sayacı) state yerine `mappet.set` ile bellekte tut, sonucu iş bitince bir kez yaz.

## Çok blok değiştiren script oyunu donduruyor

Alanı tick'lere böl: her turda birkaç yüz blok, kalan sonraki tura. Tam örnek ve bütçe seçimi: [çalışma İ7](../calismalar/ileri/is-kuyrugu.md). Her blok değişikliği ışığı yeniden hesaplatır ve çevredeki oyunculara yollanır; pahalı olan budur.

## Kaç NPC çağırabilirim?

Tek bir sayı yok; bilgisayara, NPC'lerin yol arayıp aramadığına ve morph'larına bağlıdır. Yükü asıl yapanlar yürüyen, hedef arayan ve ayrıntılı morph taşıyan NPC'lerdir.
