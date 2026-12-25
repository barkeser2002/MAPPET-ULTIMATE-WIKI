# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](repl-belgeler-2.md) · [sonraki](repl-belgeler-4.md)

### Belge penceresi

- Sol: arama kutulu liste (240 px). Sağ: seçilen girdinin sayfası. 1.3.38 ve üstünde arama bütün sınıf ve metotlarda yapılır; sonuca bir kez basınca sayfası, ikinci kez basınca bulunduğu bölüm açılır.
- Liste girdileri: paket, sınıf ve metot. Bir sınıfa çift tıklayınca içine girilir; üstteki satır bir üst seviyeye döndürür (`DocDelegate`).
- Sağ üst simge: Javadocs düğmesi (`mappet.gui.scripts.documentation.javadocs`), dış bağlantıyı açar (`mappet.gui.scripts.documentation.javadocs_url`).
- Veri, açılışta `DocMerger.getMergedDocs()` ile birleşir (aşağıda).

## Script API

Bu bölüm: REPL'de hazır değişkenler ve belge verisinin kaynağı.

### REPL'deki genel değişkenler — REPL ortamı

Ortam her oyuncu için bir kez kurulur (`ScriptManager.executeRepl`):

| Ad | Tür | Açıklama |
|---|---|---|
| `c` | `IScriptEvent` | Oyuncuyu konu alan olay (`prepareContext(key)`). |
| `s` | `IScriptPlayer` | `c.getSubject()` ile aynı. |
| `mappet` | `IScriptFactory` | Yeni `ScriptFactory()`. |

`print` çağrısı hem REPL çıktısına hem sunucu konsoluna yazılır; sohbete yazılmaz. REPL'e `ScriptManager` verilmez; yalnızca `ReplOutput` (yazdırma kanalı) görünür (`api/scripts/ReplOutput.java`).

### Belge verisinde Aralık'ta eklenen metotlar — `docs.json`

Aşağıdakiler belge verisine Aralık 2026'da girdi (sınıf bazında metot adları). Tam imza için belge penceresinde metodun sınıfını aç.
