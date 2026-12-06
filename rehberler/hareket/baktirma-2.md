# Rehber: Baktırma: bakışı çevirme ve kilitleme

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](baktirma.md)

`ad` ve `kimlik` döngüyü başlatan işlevde tanımlanır; `kimlik` her başlatmada bir artar, böylece eski döngü kendiliğinden biter. Bu kalıp [aç/kapa](../zamanlama/ac-kapa.md) sayfasında anlatılıyor.

Hangisini ne zaman kullanmalı:

- Tek seferlik çevirme: `setRotations`. Oyuncu hemen ardından kamerasını geri çevirebilir.
- Sabit bir açıda tutma: `lockRotation(yaw, pitch, kafaYaw)`. Mappet her tick kendisi uygular, döngü yazmazsın, bkz. [dondurma](dondurma.md).
- Hareket eden hedefe baktırma: yukarıdaki döngü. Hedef yer değiştirdikçe açı güncellenir.

Dikkat edilecekler:

- Oyuncuyu kendine baktırma; başlatmadan önce `oyuncu.getName() === HEDEF_ADI` kontrolü koy.
- Hedef çıkınca kilidi kaldır ve oyuncuya haber ver.
- NPC ve moblarda yapay zekâ bakışı sürekli değiştirir. Kalıcı açı için `varlik.setRotationsAI(yaw, pitch, kafaYaw)` kullan, `clearRotationsAI()` ile kaldır; NPC'de ayrıca `npc.setLookAtPlayer(false)` ve `npc.setLookAround(false)` bakınmayı kapatır.

Kaynak scriptler: `ZorlaBakis.js`, `deicideye.js`, `arkayatp.js`, `lokiiluzyon.js`
