# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](ses-kontrol-5.md)

- **Oyuncu çıkınca.** Oyuncuya özel (`playStaticAudio`) kayıtlar silinir; konumlu sesler, o oyuncu dinleyici listesinden düşer.
- **Sunucu kapanınca** kayıt sıfırlanır (`Mappet.java` içinde `ServerAudioPlayer.stopServer()`).
- **Tutamak UUID metnidir.** Script'te karşılaştırma ya da saklama için kullanılabilir, başka bir anlamı yoktur.
- **Girdi sıkıştırması.** Volume ve pitch sınır dışıysa sıkıştırılır. `NaN` volume ise 0 olur (sessiz), `NaN` pitch ise 1 olur.
- **Perde değişimi tek seferlik sesi etkiler.** Perde düşerse ses uzar, perde yükselirse bitiş zamanı değişmez (en düşük perdeye göre hesaplanır). Gerçek bitiş, istemcide `system.playing` kontrolüyle de yakalanır.
