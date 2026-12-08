# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](npc-fraksiyon-durumlar.md) · [sonraki](npc-fraksiyon-durumlar-3.md)

**NPC durum ekranı (`GuiNpcStateScreen`)**
- Başlıkta "NPC durumu" ve durum kimliği görünür (kimlik boşsa yalnız başlık).
- Düzenleyici, `GuiNpcEditor` ile aynıdır (sekmeler ve kartlar). Yeni görünümde başlık çubuğunun altında, ortalı, en fazla `NpcLookLayout.PAGE_MAX + GuiNpcEditor.PADDING * 2` genişlikte açılır.
- Ekranı kapatınca düzenlenen durum sunucuya gönderilir (`PacketNpcState`).

**Dashboard NPC paneli (`GuiNpcPanel`)**
1. Sol listeden bir NPC seç. Seçilince `default` durumu (yoksa ilk durum) açılır.
2. Yeni görünümde editörün üstünde, sekmelerin solunda **Durum: <ad>** düğmesi durur (`GuiLookButton`). Durum yoksa `Durum: -` yazar. Tıklayınca NPC'nin durumlar listesi açılır (`GuiNpcStatesOverlayPanel`).
3. Durumlar listesinde satıra sağ tık menüsü: **Durum ekle...**, **Bu durumu kopyala**, **Durum yapıştır...**, **Bu durumu yeniden adlandır...**, **Seçili durumu kaldır**. Eklerken, yapıştırırken ve yeniden adlandırırken bir ad sorulur.
4. Durum seçilince sekmeli düzenleyici görünür. Seçili durum yoksa ortada ipucu yazar: "Bu NPC'nin düzenlenecek durumu yok. Eklemek için yukarıdaki Durum düğmesini kullanın."
5. Yeni görünümde sekmeler, sırasıyla: **Genel**, **Meta**, **Can**, **Hasar**, **Hareket**, **Davranış**, **Yeniden doğma** (`GuiNpcEditor.setupNewLayout`). Her sekmenin kartları kendi sayfasında durur ve sadece seçili sekme gösterilir.
6. Eski görünümde durum seçimi, editörün yanındaki ikon düğmesiyle açılır ve seçili durum adı editörün yanında yazılır.
