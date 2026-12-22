# NPC örneklerini kurma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kurulum-2.md) · [sonraki](kurulum-4.md)

## Görev

Görevler (Quests) sekmesinde oluşturulur; adı scriptteki görev kimliğidir.

- Hedef listesinde sağ tık: öldürme, toplama, durum ya da diyalog okuma hedefi.
- Durum hedefinin İfade alanı: `state("av.zombi", subject) >= 10`. `subject` yazılmazsa sunucu state'ine bakılır.
- Belirli bir NPC'yi öldürme: Varlık `mappet:npc`, Eşleşen NBT `{State:{Id:"haydut"}}`.
- Anında (Instant) kapalıysa ödülü script ya da diyalog verir.
- Biten görev oyuncuda `quests.<görev>` state'ini 1 artırır.

## Diyalog

Diyaloglar (Dialogues) sekmesinde Tepki (NPC'nin sözü) ve Yanıt (oyuncunun seçeneği) düğümleri birbirine bağlanır. Yanıttan sonra script çalıştırmak için Tetikleyici düğümü ekle, içine Script bloğu koy. Komutla açma: `/mp dialogue open <oyuncu> <diyalog>`.

## Fraksiyon (hizip)

Fraksiyonlar (Factions) sekmesinde oluşturulur, NPC'nin Genel sekmesinde seçilir. Oyuncunun puanı `factions.<kimlik>` state'idir. Varsayılan eşikler: 100 altı saldırgan, 200 altı pasif, 1000 altı dost. Puanı hiç yazılmamış oyuncuda, varsa puanı olan başka fraksiyonlarla kurulan ilişki, yoksa Oyunculara karşı varsayılan tutum geçerlidir. Oyuncu, dost olduğu fraksiyonun NPC'lerine vuramaz.
