# codemandeath.js — analiz

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Nasıl çalışır
1. [main()](main.md) hasar türünü `c.getValue("damageType")` ile okur. Oyuncu zaten hapisteyse yeni ceza yazmaz, yalnızca döngüyü yeniden kurar.
2. [hapsiBaslat()](hapsiBaslat.md) hapis noktasını hesaplar, rastgele bir kimlik üretir ve [dongu()](dongu.md) ile [adim()](adim.md) işlevini zamanlar.
3. [adim()](adim.md) her turda geçen gerçek süreyi (en çok 1 saniye sayarak) kalandan düşer. Oyuncu hapis noktasından 0.3 bloktan fazla kaydıysa [isinla()](isinla.md) geri taşır, kaymadıysa yalnızca hızı ve düşme mesafesini sıfırlar.
4. Yaklaşık saniyede bir körlük denetlenir (süt içildiyse [korlukVer()](korlukVer.md) geri verir) ve ekran yazısı yenilenir ([titleGonder()](titleGonder.md)).
5. Oyuncu çıkarsa döngü durur; kalan süre [cikis()](cikis.md) ile kaydedilmiştir.
6. Süre bitince [serbestBirak()](serbestBirak.md) körlüğü kaldırır, dönüş noktasına ışınlar ve [gecisEfekti()](gecisEfekti.md) oynatır.

## Dikkat
- Döngü kimliği sayesinde aynı oyuncu için iki döngü birden çalışmaz: `AKTIF[oyuncu].kimlik` değişmişse eski döngü kendini bırakır.
- Ölüm ekranındayken süre akar ama ışınlama yapılmaz ([canliMi()](canliMi.md)).
- Üç tetikleyicinin de bağlanması gerekir; yalnızca `player_death` bağlanırsa çıkıp giren oyuncu hapisten kurtulur.
