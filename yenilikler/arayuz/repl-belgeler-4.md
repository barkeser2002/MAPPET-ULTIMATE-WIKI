# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](repl-belgeler-3.md) · [sonraki](repl-belgeler-5.md)

`docs.json` üretimi: `build.gradle` içindeki `scriptingJavadocsJson` görevi, JsonDoclet (`run/jsonDoclet.jar`) dosyası `run/` klasöründe varsa çalışır; yoksa depodaki `docs.json` kullanılır. Bu, dosyayı elle düzenlemenin de mümkün olduğu anlamına gelir.

Otomatik tamamlama aynı veriyi kullanır: `DocCompletionIndex.get()` `DocMerger.getMergedDocs()` çıktısından bir `CompletionIndex` kurar. Metotlar `@mchorse.mappet.api.ui.utils.DiscardMethod` ile işaretliyse dizine girmez. Okunamazsa dizin boş kalır ve editör hiçbir şey önermez.

## Ayarlar ve komutlar

| Ayar (McLib ekranındaki yol) | Tür | Varsayılan | Taraf | Ne yapar |
|---|---|---|---|---|
| `script_editor.completion` | boolean | `true` | istemci | Otomatik tamamlamayı açar. |
| `script_editor.docs_new_structure` | boolean | `false` | istemci | Belge ağacında Entities/NBT/Items/Blocks alt gruplarını açar. |
| `script_editor.sounds` | boolean | `true` | — | Script editör sesleri (bu konuda ayrıca kullanılmıyor). |
| `new_look` | boolean | `true` | istemci | Yeni görünüm; REPL, kütüphane ve belge pencerelerinin çizimini de etkiler. (Kategorisi: Mappet genel ayarları.) |

Ayar anahtarları `Mappet.java` içinde: `scriptEditorCompletion` (satır 423), `scriptDocsNewStructure` (satır 425). Ayar kategorisi `script_editor` olarak kurulur (satır 421). `markClientSide` çağrısı satır 426'dadır; yani her iki anahtar istemci ayarıdır.

REPL'in sunucu tarafı: `PacketRepl`, sunucuda `ServerHandlerRepl` ile işlenir. Sadece `SecurityPermission.SCRIPTS` yetkisi olan oyuncular çalıştırabilir; reddedilirse denetim kaydı düşer. Komut çalıştırıldığında denetim kaydı "Executed REPL code." olarak yazılır.
