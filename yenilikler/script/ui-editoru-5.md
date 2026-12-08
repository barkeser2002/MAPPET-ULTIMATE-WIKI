# Arayüz editörü paneli (GuiUIPanel)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](ui-editoru-4.md) · [sonraki](ui-editoru-6.md)

Önemli: `UIImportNote` yalnız anahtar ve argüman tutar. Metni `GuiUIPanel.describeImportWarnings()` çevirir: anahtar `mappet.gui.ui_editor.import.warning.<key>` olarak aranır, yoksa importer'ın İngilizce cümlesi gösterilir.

`UIImportNote.hints(transition, placeholders, rules, notes)` rapor ipuçlarını döndürür. Sıra: önce kurtarılanlar (`recovered_transition`, `recovered_placeholders`, `recovered_rules`), sonra ya `clean` (hiç not yoksa) ya da uyarı türüne göre: `unsupported`, `dynamic_handler`, `context`, `missing_handler`.

## Denetçi ve düzen (inspector)

Düzen iki görünümde kurulur (`newLook` = `GuiMappetDashboard.isNewLookEnabled()`):

- Yeni görünüm: denetçi sağ sütundur (`x 0.64`, genişlik `0.36`). Üstte bileşen araç çubuğu, ardından bileşen listesi, seçim etiketi, sekme düğmeleri (Özellikler / Davranış) ve kaydırmalı özellik alanı gelir. Bölümler kart (`GuiLookCard`) olarak gösterilir.
- Eski görünüm: aynı bölümler sabit koordinatlarla yerleşir; sekme yerine `inspectorMode` döner düğmesi (Özellikler / Davranış) kullanılır.

Bölümler (başlık anahtarları): ayarlar (`ui_settings`), yer tutucular (`placeholders`), tepkisel özellik kuralları (`reactive_property_rules`), bileşen kimliği ve ipuçları, kısayollar (`keybinds_key_action_label_ctrl`), bağlam öğeleri (`context_items_icon_action_label`), animasyonlar (giriş, üzerine gelme, tıklama), bileşen özel alanları (etiket, metin girişi, ilerleme çubuğu, ses, morph, öğe, düzen).

Kısayol satırı biçimi (`parseKeybinds`): `tuş | eylem | etiket | ctrl | shift | alt`. En az 3 parça ve ilk parça tamsayı olmalı; ctrl/shift/alt isteğe bağlıdır. Satır sayısı serbest.
