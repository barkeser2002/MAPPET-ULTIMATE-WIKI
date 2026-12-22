# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](repl-belgeler-4.md) · [sonraki](repl-belgeler-6.md)

## Belge verisi nereden gelir

1. **Paketteki `docs.json`** (`assets/mappet/docs.json`): `DocMerger` onu `/assets/mappet/docs.json` kaynağından okur. Temel veri budur.
2. **Eklentiler** (addon): `DocMerger.addAddonsDocs` bu sürümde boştur; başka bir modun kendi belgesini eklemesi için bırakılmıştır.
3. **Yerel klasör**: `config/mappet/documentation/` altındaki JSON dosyaları birleştirilir (`DocMerger.getMergedDocs`). `translation` adlı alt klasördeki bir dosya yalnızca adı oyunun dil koduyla birebir aynıysa eklenir (ör. `tr_tr`, uzantısız).
4. Birleştirme `DocMerger.mergeDocs(mainDocs, doc)` ile yapılır. Sonra belge paneli ağacı kurar (`parseDocs`).

Ağaç: `Scripting API` (`user` paketi), `UI API` (`ui.components`, `Graphic`) ve `extra...` paketleri. `docs_new_structure` açıksa `scripting` altında Entities / NBT / Items / Blocks alt listeleri oluşur.

`docs.json` üretimi: `build.gradle` içindeki `scriptingJavadocsJson` görevi, JsonDoclet (`run/jsonDoclet.jar`) dosyası `run/` klasöründe varsa çalışır; yoksa depodaki `docs.json` kullanılır. Bu, dosyayı elle düzenlemenin de mümkün olduğu anlamına gelir.

Otomatik tamamlama aynı veriyi kullanır: `DocCompletionIndex.get()` `DocMerger.getMergedDocs()` çıktısından bir `CompletionIndex` kurar. Metotlar `@mchorse.mappet.api.ui.utils.DiscardMethod` ile işaretliyse dizine girmez. Okunamazsa dizin boş kalır ve editör hiçbir şey önermez.
