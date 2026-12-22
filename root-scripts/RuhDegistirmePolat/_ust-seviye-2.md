# RuhDegistirmePolat.js — üst seviye kod

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    menzil: 20,              // bakılan oyuncuya en fazla kaç blok
    secimSuresiSn: 30,       // 1. kişi seçildikten sonra 2. kişiyi seçmek için süre (saniye)
    temasSn: 3,              // birbirine yakın kaldıktan sonra takasın tamamlanma süresi (saniye)
    temasMesafe: 1,          // iki oyuncu arası bu kadar yakın (blok) olunca sayaç başlar; değmeleri gerekmez
    temasBirakma: 1.5,       // bundan fazla ayrılırlarsa sayaç sıfırlanır (blok)
    yurumeGucu: 0.16,        // birbirine doğru yürüme gücü (her tick); arttırırsan daha hızlı gelirler
    zorlaSn: 6,              // bu sürede kendiliğinden yaklaşamazlarsa ZORLA yan yana ışınlanırlar (saniye)
    hareketKilidi: true,     // yakalanan oyuncular hareket edemez (yavaşlık + zıplama + yürüme/uçma hızı kilidi)
    yavaslik: 10,            // yavaşlık seviyesi
    kullanicilar: [],        // dolu ise sadece bu oyuncular scripti kullanabilir (küçük harf). Boş = herkes
    korumali: ["oyuncuadi"]      // takasa dahil edilemeyecek oyuncular (küçük harf)
};
```
