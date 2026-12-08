# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](npc-fraksiyon-durumlar-4.md) · [sonraki](npc-fraksiyon-durumlar-6.md)

## Arayüz nasıl çalışır

**Yeni görünümün çizimi**
- Ekran arka planı `LookColors.EDITOR` ile koyu boyanır. Üstte `LookDraw.header` başlık çubuğu çizilir (NPC aracında "NPC aracı yapılandırması", durum ekranında "NPC durumu" + kimlik).
- Kartlar `GuiLookCard` ile çizilir. Kart genişlikleri `NpcLookLayout` sabitlerinden hesaplanır (`TOOL_CARD_MIN` 80, `TOOL_CARD_MAX` 200, `TOOL_GAP` 10). Liste yüksekliği `NpcLookLayout.toolListHeight` ile ekrana göre ayarlanır.

**Fraksiyon puan çubuğu (`FactionBar`, `GuiFactionCard`)**
- Çubuk, Günlük (journal) ekranındaki fraksiyon kartında çizilir (`GuiJournalScreen`). Kart 24 piksel yüksekliğindedir ve çubuk kartın alt kısmındadır.
- Her eşik için bir dilim çizilir. Dilimler eşiğin renkli, soluk (alfa `0x50`) zemini üstünde durur.
- Oyuncunun puanının bulunduğu eşiğin dilimi, kendi aralığı içinde doldurulur: önceki eşik puanından bu eşiğin puanına kadar.
- İlk ve son dilim her zaman tam dolu görünür. Bu kural, eski çubukla aynıdır.

**Durum satırı yerleşimi (`StateRowLayout`)**
- Genişlik `width * 35 / 100` ile anahtar alanına verilir. Bu değer 50 ile 160 arasında tutulur.
- Tür düğmesi 44 piksel, kaldırma simgesi 16 piksel, aralar 4 piksel.
- Satır dar kalırsa anahtar 24 pikseli kadar küçülür ve değer alanına en az 60 piksel bırakılır.
- Satır yüksekliği `GuiState.HEIGHT` = 20.
