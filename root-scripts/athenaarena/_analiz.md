# athenaarena.js — analiz

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncular birbirine düello teklif eder ve hamleleri sunucu tarafında atılan zarlarla çözülür. RP zarı yakındaki oyunculara duyurulur ve yetkililer için kaydı tutulur. Dereceli ve Savaş maçlarında kazanana göre Elo puanı ve sıralama güncellenir; Dostluk maçları puansızdır, aynı iki oyuncu arasında günde en fazla 3 maç puan verir.

## Giriş noktaları
- [main()](main.md): arenayı açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [watch()](watch.md): süren düelloları ve zaman aşımlarını izleyen döngü.

## Ayarlar
- `CFG.owners` (`[]`): yonetici oyuncu adlari (athena_rp.js ile ayni liste)
- `CFG.turnSeconds` (`90`): bir hamle icin beklenen sure (sonra zaman asimi ilan edilebilir)
- `CFG.challengeSeconds` (`180`): meydan okuma gecerlilik suresi
- `CFG.voidIdleMinutes` (`15`): bu kadar suredir hamle yoksa mac hukumsuz sayilir
- `CFG.winPts` (`15`): dereceli / savas maci kazanana RP puani
- `CFG.losePts` (`3`): katilim puani
- `CFG.dailyRpCap` (`60`): oyuncu basina gunluk arena RP puani
- `CFG.pairDailyCap` (`3`): ayni iki oyuncu arasinda gunluk dereceli mac limiti
- `CW` (`384`): icerik satir genisligi

## Dikkat
- Karakter seviyelerini başka bir rol yapma scriptinin kayıtlarından okur; o kayıtlar yoksa varsayılan değerler kullanılır.

## İlgili rehberler
- [Düzen kutuları: column, row, scroll](../../rehberler/arayuz/duzen-kutulari.md)
- [Rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
