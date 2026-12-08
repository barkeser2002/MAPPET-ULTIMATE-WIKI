# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](otomatik-tamamlama-2.md) · [sonraki](otomatik-tamamlama-4.md)

## Kabul ve tuşlar

| Tuş | Liste açıkken davranış |
|-----|------------------------|
| Yukarı / Aşağı ok | Seçimi bir satır yukarı/aşağı taşır |
| Fare tekerleği (liste üstündeyken) | Seçimi taşır |
| Tab | Seçili öneriyi her zaman kabul eder |
| Enter (numpad Enter dahil) | Yalnızca alıcının tipi bilindiyse kabul eder (altta `Enter` yazar). Tip bilinmiyorsa Enter normal satır sonu yapar, yalnızca Tab kabul eder (altta `Tab` yazar) |
| Esc | Listeyi kapatır, metin değişmez |
| Ctrl + Boşluk | Listeyi açar veya yeniden hesaplar |
| Sol tık (liste satırı) | O satırı seçip kabul eder |

Kabul edilen metin: metot ise `ad()` yazılır (zaten `(` varsa yalnız ad). Fonksiyon/metot parametre alıyorsa imleç bir geri çekilir.

## Script API

Öneriler dokümantasyondan gelir: `DocCompletionIndex.get()` ilk kullanımda `DocMerger.getMergedDocs()` ile birleştirilmiş dokümanı (`assets/mappet/docs.json` ve eklentiler) okur. `DocMethod` içinde `@DiscardMethod` notu olan metotlar atlanır. Dokümanın okunamaması durumunda liste boş kalır, hata oluşmaz.

Tip çıkarımı (`ScriptCompletion`):

- `mappet` her zaman `IScriptFactory` tipindedir.
- Fonksiyonun ilk parametresi (`function main(c)`) `IScriptEvent` tipindedir.
- Değişken, üstteki son atamasının (`x = ...`) tipini alır. En fazla 6 atama derinliğine bakılır (`MAX_DEPTH`).
- Çağrı zinciri (`c.getSubject().getInventory()`) her adımda dokümandaki dönüş tipini takip eder. Özellik gibi kullanılan (`c.subject`) üyeler için `get`, `is` önekli getter'lar da denenir.
- Alt tipler de denenir: `IScriptEvent.getSubject()` dönüşü bir oyuncuysa oyuncunun metotları da listeye girer.
