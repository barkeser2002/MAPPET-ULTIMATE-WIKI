# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](repl-belgeler-5.md) · [sonraki](repl-belgeler-7.md)

| Dosya | Değişiklik |
|---|---|
| `ScriptManager.java` | `executeRepl` artık `MappetScriptGuard.scan` ile zararlı imzaları reddeder, `MappetSecurityJail` ile sarar, oyuncu başına motoru UUID ile tutar. Çıkışta `clearRepl` motoru ve çıktıyı siler. |
| `GuiLibrariesOverlayPanel.java` | Yeni görünüm için `GuiLookStringSearchList` ve `GuiLookStringList` eklendi. |
| `GuiDocumentationOverlayPanel.java` | Yeni görünüm çizimi. `UIProgressComponent` kopyalanan metotlar listesine girdi. Varsayılan "Documentation is unavailable" metni `mappet.gui.scripts.documentation.unavailable` anahtarına taşındı. |
| `GuiScriptPanel.java` | REPL'e `newLook` geçiliyor; belge ve kütüphane açma yolları (satır 338–342, 394–398) değişmedi. |
| `DocCompletionIndex.java` | Yeni (ya da yeni taşınan): belge verisinden tamamlama dizini kurar. |
| `docs.json` | 1086 satır eklendi, 47 silindi. Yeni metotlar ve sınıflar yukarıda. |
| `tr_TR.lang` | `mappet.gui.scripts.*` anahtarları Türkçe olarak eklendi. |

Not: `git diff` çıktısında `GuiRepl` ve belge panelinin Aralık öncesi tabanda da var olduğu görülüyor; yani bu pencereler yeni eklenmedi, yeniden çizildi ve belge verisi genişletildi.
