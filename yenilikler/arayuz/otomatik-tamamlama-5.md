# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](otomatik-tamamlama-4.md) · [sonraki](otomatik-tamamlama-6.md)

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Tür | Varsayılan | Taraf | Açıklama |
|-------------------|-----|-----------|-------|----------|
| `script_editor.completion` | boolean | `true` | istemci | Metot ve ad önerileri. Kapalıysa liste hiç açılmaz (`Mappet.scriptEditorCompletion`) |

Ayar, `Mappet.java` içinde `builder.category("script_editor")` altında `builder.getBoolean("completion", true)` ile tanımlanır. Dil dosyasında başlığı "Metot önerileri"dir (`mappet.config.script_editor.completion`). Komut yoktur.

## Arayüz nasıl çalışır

- Liste, editörün `drawCompletions` çiziminde ayrı bir kutu olarak çizilir. Her satır: `ad(argümanlar)` solda, dönüş tipi sağda. Seçili satır ana renkle vurgulanır.
- Alt satır (footer): solda seçili önerinin sahibi (ör. `IScriptEvent`), sağda `Enter` ya da `Tab` ve `seçili/toplam` (ör. `1/12`). Adlar için sahip boştur, dönüş yerine tür ya da `function`, `var`, `param`, `global`, `keyword` yazar.
- Kabul edildikten sonra metin değişir, editöre değişiklik bildirilir (`notifyChange`) ve `script_editor.sounds` açıksa bir ses çalar (`BLOCK_STONE_PLACE`).

### Durum çubuğu (ScriptStatus, GuiScriptStatusBar)

Yeni görünümde (`Mappet.guiNewLook`, varsayılan açık) script editörünün altında 16 px yüksekliğinde bir çubuk durur (`GuiScriptStatusBar.HEIGHT`).
