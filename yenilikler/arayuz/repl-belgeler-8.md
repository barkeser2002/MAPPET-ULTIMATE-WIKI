# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](repl-belgeler-7.md) · [sonraki](repl-belgeler-9.md)

| Dosya | Değişiklik |
|---|---|
| `ScriptManager.java` | `executeRepl` artık `MappetScriptGuard.scan` ile zararlı imzaları reddeder, `MappetSecurityJail` ile sarar, oyuncu başına motoru UUID ile tutar. Çıkışta `clearRepl` motoru ve çıktıyı siler. |
| `GuiLibrariesOverlayPanel.java` | Yeni görünüm için `GuiLookStringSearchList` ve `GuiLookStringList` eklendi. |
| `GuiDocumentationOverlayPanel.java` | Yeni görünüm çizimi. `UIProgressComponent` kopyalanan metotlar listesine girdi. Varsayılan "Documentation is unavailable" metni `mappet.gui.scripts.documentation.unavailable` anahtarına taşındı. |
| `GuiScriptPanel.java` | REPL'e `newLook` geçiliyor; belge ve kütüphane açma yolları değişmedi. |
| `DocCompletionIndex.java` | Yeni: belge verisinden tamamlama dizini kurar. |
| `docs.json` | Yeni metotlar ve sınıflar eklendi; listesi yukarıda. |
| `tr_TR.lang` | `mappet.gui.scripts.*` anahtarları Türkçe olarak eklendi. |

Not: REPL ve belge penceresi Aralık'tan önce de vardı. Bu pencereler yeni eklenmedi, yeniden çizildi ve belge verisi genişletildi. v1.3.17'den beri REPL'e gönderilen kodda ve dönen çıktıda 32 KB sınırı yoktur.
