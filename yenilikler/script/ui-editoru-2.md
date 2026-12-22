# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](ui-editoru.md) · [sonraki](ui-editoru-3.md)

6. Canlı önizleme: sol üstteki alan (`previewPanel`) ekranın istemci tarafı çizimini gösterir (`refreshPreview()`). Önizleme kırpılmış bir düzenleyici görünümüdür; oyunda gerçek davranışı göstermez. Gerçek test için **Oyunda aç** (`Icons.PLAY`) kullan.
7. Kaydet: düzenlemeler panel içinde anında veri modeline yazılır. Sunucuya gönderme `GuiMappetDashboardPanel.saveChanges()` ile yapılır. Ctrl+S (`saveNow`) hemen kaydeder. Başka girdiye geçmek, paneli değiştirmek ve dashboard'u kapatmak da kaydeder.
8. **Oyunda aç** önce kaydeder, sonra oyuncunun sohbetine `/mp ui open <oyuncu> <ekranId>` komutunu gönderir (`preview()`). `/mp` komutları yetki seviyesi 2 (operatör) ister.

### Araç çubuğu

Yeni görünümde (`gui.new_look` açık, varsayılan) düğmeler editörün üstündeki çubukta, **Kaydet** düğmesinin solunda yan yana durur. Eski görünümde sağ kenarda alt alta sıralanır.

| Simge | Tooltip anahtarı (tr_TR) | Ne yapar |
|---|---|---|
| Oynat (`PLAY`) | `ui_editor.open_in_game` = Oyunda aç | Kaydet + `/mp ui open` |
| Kopyala (`COPY`) | `ui_editor.copy_generated_ui_script` = Üretilen arayüz scriptini kopyala | `UIScriptExporter.export` çıktısını panoya koyar |
| Yapıştır (`PASTE`) | `ui_editor.import_ui_script_from_clipboard` = Panodan arayüz scripti içe aktar | Panodaki scripti içe aktarır |
| Kitaplık (`DUPE`) | `ui_editor.open_prefab_library` = Hazır yapı kitaplığını aç | Hazır ekran ve hazır parça menüsü |
| Geri al (`LEFTLOAD`) | `ui_editor.undo` = Geri al | Geçmişten bir önceki durum |
| Yinele (`RIGHTLOAD`) | `ui_editor.redo` = Yinele | İleri al |
| Ekle / Kaldır / Yukarı / Aşağı | bkz. adım 2 ve 4 | Bileşen ağacını düzenler. Bu dört düğme araç çubuğunda değil, denetçinin en üstündedir |
