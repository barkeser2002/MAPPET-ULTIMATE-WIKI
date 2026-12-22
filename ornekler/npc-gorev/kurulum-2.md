# NPC örneklerini kurma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kurulum.md) · [sonraki](kurulum-3.md)

## Birden çok durumu olan NPC

Bazı örnekler (üç aşamalı boss, eskort) NPC'nin durumları (states) arasında geçiş yapar. **Tetikleyiciler durumun içinde saklanır.** Boş eklenen bir durumda hiçbir script bağlı değildir ve NPC o duruma geçince susar.

1. Önce `default` durumunu tamamla: görünüş, can, fraksiyon, tetikleyiciler.
2. Sekmelerin solundaki Durum düğmesine bas (eski görünümde üç noktalı simge), listede durumun üstüne sağ tıkla, Bu durumu kopyala.
3. Yine sağ tıkla, Durum yapıştır, yeni adı yaz (`takip`, `ofkeli`).
4. Yeni durumu listeden seç, yalnızca farklı olacak alanları değiştir.

Meta sekmesindeki Durumları düzenle başka bir şeydir: NPC'nin state değerlerini açar.

## Genel tetikleyiciler

Sunucu ayarları (Server settings) sekmesindedir ve bütün sunucuyu etkiler.

| Panelde | İngilizce | Scriptte |
| --- | --- | --- |
| Varlık: öldü | Entity: death | subject ölen, object öldüren |
| Varlık: hasar aldı | Entity: hurt | subject vurulan, object vuran |
| Oyuncu: sohbet mesajı | Player: chat message | `c.getValue("message")` |
| Oyuncu: giriş yaptı | Player: logged in | subject oyuncu |
| Blok: oyuncu etkileşime girdi | Block: interacted by a player | `x`, `y`, `z`, `hand` |
| Sunucu: tik | Server: ticking | Sıklık yazmayı unutma |

Aynı tetikleyiciye birden çok örnek bağlanabilir: her biri için ayrı Script bloğu ekle. Değerlerin tamamı: [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md).
