# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](repl-belgeler-4.md) · [sonraki](repl-belgeler-6.md)

## Arayüz nasıl çalışır

- **REPL**: `GuiRepl` iki parçalıdır. Alt kısımda `GuiTextEditor` (yükseklik 100 px, alta yapışık). Üstte `GuiScrollElement` günlüğü. Her satır `GuiReplText` ile; girdi gönderilince sunucuya `PacketRepl` gider, sonuç `ClientHandlerRepl` ile günlüğe eklenir.
  - Yeni görünümde (`newLook`): zebra şeritleri `LookColors.HOVER`, girdi üstünde `LookColors.BORDER` çizgisi, metin `LookColors.TEXT_SOFT`.
  - Eski görünümde: `ColorUtils.HALF_BLACK` şeritleri.
- **Kütüphane**: `GuiLibrariesOverlayPanel`, `GuiStringOverlayPanel` üzerine kurulur. Yeni görünümde liste `GuiLookStringSearchList` ile değiştirilir; satırlar düz çizilir, yalnızca seçili satır vurgulanır. Kart `LookDraw.card` ile çizilir.
- **Belge**: `GuiDocumentationOverlayPanel`. Yeni görünümde solda kolon (`LookDraw.column`), sağda kart (`LookDraw.card`) çizilir; x konumu 240 yerine 248 olur. Liste satırları `GuiDocEntryList.drawListElement` ile çizilir.
- **Kaydetme**: REPL'de kaydetme yoktur; girdi yalnızca bir sunucu isteği olarak gider. Kütüphane listesi kapanınca kaydedilir. Script'in kendisi editörün normal kaydıyla kaydedilir.

## Aralık'ta ne değişti

| Dosya | Değişiklik |
|---|---|
| `GuiRepl.java` | Yeni görünüm desteği eklendi. `GuiRepl(Minecraft, boolean newLook)` kurucusu. `GuiReplText` yeni görünüm için renk alır ve bağlam menüsü metni `IKey.str("Copy text")` yerine `mappet.gui.scripts.repl.context.copy_text` anahtarından gelir. |
| `ReplOutput.java` | Yeni dosya (`api/scripts/`). Eskiden REPL motoru tüm script yöneticisini alıyordu; artık yalnızca `replPrint` ve `take` ile çıktı kanalı verilir. Kod yorumu bunu güvenlik değişikliği olarak anlatır. |
