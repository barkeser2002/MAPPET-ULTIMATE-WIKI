# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](otomatik-tamamlama-4.md) · [sonraki](otomatik-tamamlama-6.md)

Ayar, `Mappet.java` içinde `builder.category("script_editor")` altında `builder.getBoolean("completion", true)` ile tanımlanır. Dil dosyasında başlığı "Metot önerileri"dir (`mappet.config.script_editor.completion`). Komut yoktur.

## Arayüz nasıl çalışır

- Liste, editörün `drawCompletions` çiziminde ayrı bir kutu olarak çizilir. Her satır: `ad(argümanlar)` solda, dönüş tipi sağda. Seçili satır ana renkle vurgulanır.
- Alt satır (footer): solda seçili önerinin sahibi (ör. `IScriptEvent`), sağda `Enter` ya da `Tab` ve `seçili/toplam` (ör. `1/12`). Adlar için sahip boştur, dönüş yerine tür ya da `function`, `var`, `param`, `global`, `keyword` yazar.
- Kabul edildikten sonra metin değişir, editöre değişiklik bildirilir (`notifyChange`) ve bir ses çalar (`BLOCK_STONE_PLACE`).

### Durum çubuğu (ScriptStatus, GuiScriptStatusBar)

Yeni görünümde (`Mappet.guiNewLook`, varsayılan açık) script editörünün altında 16 px yüksekliğinde bir çubuk durur (`GuiScriptStatusBar.HEIGHT`).

- Sol taraf: `Satır N, Sütun M` (imleç). Yanına, hata varsa `N. satırda hata` ve `Satır kaydırma` (kaydırma açıksa) eklenir. Hata metni kırmızımsı renkle çizilir.
- Sağ taraf: script dilinin adı. Uzantı `js` veya boşsa `JavaScript`, `kts`/`kt` ise `Kotlin`, diğerleri büyük harf olarak gösterilir (`ScriptStatus.language`).
- Yer yetmezse parçalar sondan düşer; dil adı yalnız imleç konumu için yer kaldığında görünür.
- REPL editörün yerini aldığında çubuk çizilmez.
