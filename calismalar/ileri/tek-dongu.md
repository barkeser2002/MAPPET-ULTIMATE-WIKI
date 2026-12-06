# Çalışma İ4: Tek döngü, çok bölge

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](tek-dongu-2.md)

**Düzey:** ileri · **Süre:** 50 dk · **Önce oku:** [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md), [nabız kontrolü](../../rehberler/zamanlama/nabiz-kontrolu.md), [geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)

## Görev

Oyuncuların yere bıraktığı şifa bölgeleri yaz:

- Her bölge 4 blok yarıçaplıdır ve 15 saniye yaşar; içindeki oyunculara yarım saniyede 1 can verir ve kenarında parçacık halkası gösterir.
- Aynı anda en çok 20 bölge olabilir.
- Kaç bölge olursa olsun sunucuda tek bir döngü dönsün.
- Son bölge bitince döngü dursun; yeni bölge kurulunca yeniden başlasın.
- Bir bölgede hata çıkarsa diğerleri çalışmaya devam etsin; döngü ölürse bir sonraki kullanımda dirilsin.

## İpuçları

- Bölge listesi kimsenin malı değil, sunucunundur: [geçici bellekte](../../rehberler/veri-saklama/gecici-bellek.md) tek anahtarda dursun.
- "Döngü çalışıyor mu" sorusunu bayrakla değil nabızla cevapla: döngü her turda zaman damgası bıraksın.
- Zaman damgası için `getTotalTime()` kullan; bölgenin bitişi için `Date.now()` yeterlidir.
