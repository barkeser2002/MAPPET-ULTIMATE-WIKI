# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](npc-fraksiyon-durumlar-2.md) · [sonraki](npc-fraksiyon-durumlar-4.md)

**Dashboard fraksiyon paneli (`GuiFactionPanel`)**
1. Sol listeden bir fraksiyon seç. Seçilmediyse ipucu yazar: "Düzenlemeye başlamak için soldaki listeden bir fraksiyon seçin veya oluşturun..."
2. Yeni görünümde dört kart vardır:

| Kart (tr_TR) | İçerik |
|---|---|
| **Genel** (`cards.general`) | Başlık, görünen renk, Görünür (onay kutusu) |
| **Puan ve tutumlar** (`cards.score`) | Varsayılan puan (tam sayı), Varsayılan tutum (herkes için), Oyunculara karşı varsayılan tutum |
| **İlişkiler** (`relations.label`) | Diğer fraksiyonlarla ilişki satırları. Kartın başlığındaki **+** düğmesi fraksiyon seçtirir. |
| **Puan eşikleri** (`cards.thresholds`) | Açıklama metni ve **Kendi ilişkisini yapılandır...** düğmesi |

3. Tutum düğmeleri tıklandıkça değer değiştirir: **Saldırgan**, **Pasif**, **Dost** (sırayla).
4. **+** ile açılan seçim penceresi, hem kendisi hem de zaten ilişkisi olan fraksiyonları listelemez. Seçince ilişki **Pasif** tutumla eklenir.
5. İlişki satırına sağ tık, **Bu ilişkiyi kaldır** menüsünü açar.
6. **Kendi ilişkisini yapılandır...** düğmesi, eşik düzenleyici penceresini açar. Eşik ekle ve eşik kaldır menüsü burada. Her eşik için başlık, renk, puan ve tutum alanları vardır (`mappet.gui.factions.overlay.*`).
