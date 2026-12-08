# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](ses-kontrol-4.md) · [sonraki](ses-kontrol-6.md)

Fade'in gerçek işleyişi:
- Sunucu fade'i `from -> to` aralığı ve kalan tik sayısıyla (`ticks`) gönderir. İstemci `AudioFade` ile her tik seviyeyi hesaplar (`at(tick) = from + (to - from) * tick / ticks`).
- Sunucu tarafında fade de aynı formülle izlenir. Sonradan giren oyuncuya PLAY paketi ile birlikte "kalan fade" CONTROL paketi gider, böylece geç gelen oyuncu da aynı yerde fade'i görür.
- Fade hedefi 0 ise: sunucu kayıdı fade bitişinde siler (STOP gönderir); istemci de kendi bitişinde sesi durdurur.
- Fade dışında `setAudioVolume` her zaman fade'i iptal eder.

## Sınırlar ve dikkat edilecekler

- **256 sınırı yalnız sunucudadır.** İstemcide ayrı bir toplam sınır görünmüyor. Dolunca `playAudio` `null` döner ve log'a uyarı yazılır (dakikada en fazla 1).
- **Bekleyen sesler de sayılır.** Dosyası hazır olmayan `playAudio` çağrıları 256'lık sayıya girer. Her tikte aynı hazır olmayan sesi çağıran bir script, aynı ses için en fazla 8 kayıt tutabilir; 9. çağrıda en eski tek seferlik bekleyen kayıt atılır.
- **Sınır aşımında `null`.** Script `null` tutamağa `setAudioVolume` yaparsa `false` döner; hata atmaz. Dönüş değerini kontrol etmeden zincirlemeyin.
- **Süre ve fade sunucu tikiyle sayılır.** Tek oyunculu oyun duraklatılınca sunucu tiki durur, dolayısıyla sesin süresi ve fade'i de durur. Duvar saati kullanılmaz.
- **Tek seferlik sesler bitince kayıt silinir.** Süre, perdeye göre uzatılmış süre + 2 sn tamponla hesaplanır. Bitmiş sese `setAudioVolume` `false` döner.
- **Döngüde menzil.** Döngü, dinleyici menzile girince başlar ve çıkınca durur; tek seferlik ses ise başladığı andaki dinleyicilere çalar.
