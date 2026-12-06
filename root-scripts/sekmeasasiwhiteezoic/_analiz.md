# sekmeasasiwhiteezoic.js — analiz

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Eşya kullanılınca oyuncuyu baktığı yöne doğru zıplatır. Düz bakınca uzun ve alçak, yukarı bakınca kısa ve yüksek sıçrar. İnene kadar düşme hasarı almaz; kalkışta, havada ve inişte parçacık ve ses oynar.

## Giriş noktaları
- [main()](main.md): eşyanın tetikleyicisi.
- [sekmeTick()](sekmeTick.md): zıplama sürerken her tick çalışan döngü.

## Ayarlar
- `SEKME_COOLDOWN_MS` (5000): bekleme süresi.
- `SEKME_MAX_TICKS` (100): döngünün en uzun ömrü.
- `SEKME_FORWARD` (1.18), `SEKME_VERTICAL_FORWARD` (0.32): düz ve tam yukarı bakışta ileri hız.
- `SEKME_LIFT` (0.65), `SEKME_EXTRA_LIFT` (0.45): dikey hız ve yukarı bakışta eklenen pay.

## Nasıl çalışır
1. [main()](main.md) bekleme süresini geçici bellekten okur (`mappet.get(anahtar + ".ready")`). Oyuncu yerde değilse ya da binekteyse çalışmaz.
2. Bakışın dikey bileşeni 0 ile 1 arasına sıkıştırılır (`aim`). İleri hız `aim` arttıkça 1.18'den 0.32'ye iner, dikey hız 0.65'ten 1.10'a çıkar.
3. `player.setMotion(...)` hızı yazar. Ardından Minecraft oyuncu nesnesinin `field_70133_I` (hız değişti) alanı `true` yapılır ki yeni hız istemciye gönderilsin.
4. Döngüye gereken değerler `c.setValue` ile taşınır ve `c.scheduleScript("sekmeTick", 1)` aynı dosyadaki işlevi bir tick sonra çağırır.
5. [sekmeTick()](sekmeTick.md) her tick `setFallDistance(0)` çağırır. Oyuncu önce havalanmış, sonra yere değmişse [sekmeLanding()](sekmeLanding.md) iniş efektini oynatır ve döngü biter.
6. 2. ve 4. tick'te kalkış noktasında genişleyen halkalar ([sekmeRing()](sekmeRing.md)), havadayken iki tick'te bir iz ([sekmeTrail()](sekmeTrail.md)) çizilir.
