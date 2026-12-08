# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](repl-belgeler.md) · [sonraki](repl-belgeler-3.md)

### Kütüphane penceresi

- Liste, scriptin `libraries` alanını düzenler. Kapatınca liste doğrudan bu alana yazılır (`onClose`).
- Boş alana / listeye sağ tık:
  - "Kütüphane ekle..." (`mappet.gui.scripts.libraries.context.add`): yalnızca sunucudaki script adlarını gösterir.
    - Uzantısı ana scriptle aynı olmayanlar gizlenir (ör. `.js` scriptte `.js` olmayanlar).
    - Ana script kendisi listelenmez.
    - Zaten ekli olanlar listelenmez.
  - "Bu kütüphaneyi kaldır" (`...libraries.context.remove`): yalnızca bir kütüphane seçiliyse görünür.
- Liste sıralıdır. Hiç kütüphane yoksa "sağ tıkla" ipucu çizilir.

### Belge penceresi

- Sol: arama kutulu liste (240 px). Sağ: seçilen girdinin sayfası.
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

`print` çağrısı hem sohbete hem REPL çıktısına yazılır. REPL'e `ScriptManager` verilmez; yalnızca `ReplOutput` (yazdırma kanalı) görünür (`api/scripts/ReplOutput.java`).
