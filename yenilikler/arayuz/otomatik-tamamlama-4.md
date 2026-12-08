# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](otomatik-tamamlama-3.md) · [sonraki](otomatik-tamamlama-5.md)

- Script UI düzenleyicisinde (`GuiUIPanel`) ek değişkenler `implicit` olarak verilir. Tetikleyici bloğunda `c` tipi `IScriptEvent` olarak tanıtılır (`GuiScriptTriggerBlockPanel`).

Yapı (`CompletionIndex`): `methods(type)` önce tipin kendi metotlarını, sonra üst sınıf/arayüzlerin metotlarını verir. Aynı imzalı metot bir kez listelenir. `subtypeMethods` ve `all()` yukarıdaki yedek listeleri üretir.

Sınır değerleri:

| Sabit | Değer | Yer |
|-------|-------|-----|
| Liste satırı (görünen) | 8 | `GuiTextEditor.COMPLETION_ROWS` |
| En fazla öneri | 60 | `GuiTextEditor.COMPLETION_LIMIT` |
| Tip bilinmiyorken en az harf | 2 | `ScriptCompletion.UNTYPED_PREFIX` |
| Atama takip derinliği | 6 | `ScriptCompletion.MAX_DEPTH` |

Noktasız adlar (`ScriptNames`): fonksiyonlar (parametreleriyle), `var`/`let`/`const` tanımları, satır başı atamalar, fonksiyon parametreleri, `mappet` ve implicit adlar. Yorum ve metin içi (string) atlanır. Adların sırası: script adları, sonra `mappet`, sonra anahtar kelimeler (`KEYWORDS`, yalnız başlangıca göre eşleşir). İmleç sonrası metin de (`rest`) taranır, yani aşağıda tanımlanan fonksiyon da önerilir. Yazılmakta olan kelime öneride kendini tekrar etmez.

Konum (`CompletionPlacement.place`): liste imlecin satırının altına açılır. Altta yer yoksa üstüne açılır. İki tarafta da sığmazsa daha az satır gösterir (en az 1). Liste editörün dışına çıkmaz. Genişlik en az 160 px'dir.

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Tür | Varsayılan | Taraf | Açıklama |
|-------------------|-----|-----------|-------|----------|
| `script_editor.completion` | boolean | `true` | istemci | Metot ve ad önerileri. Kapalıysa liste hiç açılmaz (`Mappet.scriptEditorCompletion`) |
