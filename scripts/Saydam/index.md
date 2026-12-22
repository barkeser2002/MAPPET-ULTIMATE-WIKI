# Saydam.js

[← Master](../../wiki.md) · Ham kod: [Saydam.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Saydam.js)

Oyuncunun yeteneklerini doğrudan yazar: uçuş, hasar almama ve yaratıcı kip yeteneği açılır, istemciye yetenek paketi gönderilir. Adına karşın görünmezlik vermez.

**Çalıştırma:** `/mp script exec @p Saydam`. Sonunda sohbete `packet gonderildi` yazar.

**Dikkat:**

- Bloktan geçme bayrağı da yazılır ama oyun onu her tick seyirci kipine göre yeniden belirler; kalıcı olması beklenmez.
- Kapatan bir script yok.
- Oyunun iç alan adlarını (`field_...`) kullanır; yalnız 1.12.2 için geçerlidir.

Java.type: `net.minecraft.network.play.server.SPacketPlayerAbilities`

## Parçalar
- [main()](main.md)
