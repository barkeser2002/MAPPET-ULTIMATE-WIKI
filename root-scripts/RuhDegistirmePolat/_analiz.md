# RuhDegistirmePolat.js — analiz

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
İlk kullanım birinci kişiyi, ikinci kullanım ikinci kişiyi seçer. İkisi de hareket edemez halde birbirine doğru yürütülür, süre dolarsa yan yana ışınlanır. 1 blok mesafede 3 saniyelik sayaç başlar; bitince zırh ve ikinci el dahil bütün envanter ile morph'lar değişir.

## Giriş noktaları
- [main()](main.md): kişi seçer ve takası başlatır.
- [takasGiris()](takasGiris.md): oyuncu girişi tetikleyicisi; takas sırasında çıkan oyuncunun hareket kilidini açar, takası sürdürmez.

## Ayarlar
- `AYAR.menzil` (`20`): bakılan oyuncuya en fazla kaç blok
- `AYAR.secimSuresiSn` (`30`): 1. kişi seçildikten sonra 2. kişiyi seçmek için süre (saniye)
- `AYAR.temasSn` (`3`): birbirine yakın kaldıktan sonra takasın tamamlanma süresi (saniye)
- `AYAR.temasMesafe` (`1`): iki oyuncu arası bu kadar yakın (blok) olunca sayaç başlar; değmeleri gerekmez
- `AYAR.temasBirakma` (`1.5`): bundan fazla ayrılırlarsa sayaç sıfırlanır (blok)
- `AYAR.yurumeGucu` (`0.16`): birbirine doğru yürüme gücü (her tick); arttırırsan daha hızlı gelirler
- `AYAR.zorlaSn` (`6`): bu sürede kendiliğinden yaklaşamazlarsa ZORLA yan yana ışınlanırlar (saniye)
- `AYAR.hareketKilidi` (`true`): yakalanan oyuncular hareket edemez (yavaşlık + zıplama + yürüme/uçma hızı kilidi)
- `AYAR.yavaslik` (`10`): yavaşlık seviyesi
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular scripti kullanabilir (küçük harf). Boş = herkes
- `AYAR.korumali` (`["oyuncuadi"]`): takasa dahil edilemeyecek oyuncular (küçük harf)
