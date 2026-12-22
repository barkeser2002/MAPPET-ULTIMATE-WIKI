# enerjikalkanibypolat.js — analiz

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Açıkken oyuncuya hasarı tamamen kesen direnç etkisi verilir, kalkan alanına giren varlıklar komutla dışarı ışınlanır. Kalkanın yüzeyi küp biçiminde yeşil ve gri parçacıklarla çizilir.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.
- [kalkanTick()](kalkanTick.md): kalkan döngüsü.

## Ayarlar
- `ISIM` (`"Source"`): Chat mesajında görünen isim
- `SCRIPT_ADI` (`"enerjikalkanibypolat"`): Mappet'teki bu scriptin adı. Boşsa otomatik bulmaya çalışır,
- `R` (`3`): Kalkanın yatay yarıçapı (blok) -> (2R+1) x (2R+1) alan
- `ALT` (`1`): Oyuncunun kaç blok altına insin
- `UST` (`4`): Oyuncunun kaç blok üstüne çıksın
- `MESAJ_MENZIL` (`15`): Chat mesajını duyanların mesafesi

## Dikkat
- `SCRIPT_ADI` değişkeni panelde verdiğiniz script adıyla aynı olmalıdır; farklıysa döngü başlamaz ve kalkan ilk adımdan sonra durur. Sahibini dışarı atılmaktan koruyan etiket `/tag` komutuyla verilir; bu komut oyunun 1.12.2 sürümünde hazır gelmez, `/scoreboard players tag` ile değiştirilmezse kalkan sahibini de iter.

## İlgili rehberler
- [Hata yakalama ve log](../../rehberler/temeller/hata-yakalama.md)
- [Gecikmeli çalıştırma: scheduleScript](../../rehberler/zamanlama/gecikmeli-calistirma.md)
