# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](dts-2.md)

`/mp script dts` komutu, Mappet script API'sinin TypeScript tanımlarını (`mappet.d.ts`) üretir. VS Code gibi editörler bu dosya sayesinde script'lerde metot önerir ve tür hatalarını gösterir. Kullanan: script yazan harita yapımcısı ve sunucu sahibi.

## Nasıl kullanılır

1. Oyunda ya da sunucu konsolunda komutu çalıştır: `/mp script dts`
2. Başarılıysa sohbette dosyanın tam yolu yazılır (`config/mappet/mappet.d.ts` altında).
3. `mappet.d.ts` dosyasını, tanımını kullanacak script'in yanına kopyala. Script'in `/// <reference>` yolu göreli olduğu için dosya yan yana olmalı (bkz. aşağıdaki VS Code bölümü).
4. Script dosyasının en üstüne şunu yaz:

```js
/// <reference path="mappet.d.ts" />
```

5. Komutu her mod güncellemesinden sonra yeniden çalıştır. Komut dosyayı her seferinde baştan yazar.

## Dosya yeri ve adı

| Özellik | Değer |
|---|---|
| Klasör | `Mappet.configFolder` altında `mappet/` (Forge config klasörü; ör. `config/mappet/`) |
| Dosya adı | Sabit: `mappet.d.ts` |
| Kodlama | UTF-8 |
| Klasör yoksa | `mkdirs()` ile oluşturulur |
| Yazma | `AtomicFiles.write(...)` ile; aynı dosya varsa üzerine yazılır |
| Başarı mesajı | `mappet.success.scripts.dts`: dosyanın mutlak yolunu gösterir |
| Hata mesajı | `mappet.error.script.dts_failed`: "Could not write mappet.d.ts: %s" (ör. `docs.json` jar içinde bulunamazsa) |

Dosya script klasörüne (dünya içindeki `mappet/scripts`) yazılmaz. Orada `.json` olmayan her dosya bütünlük listesinde script sayılır; `.d.ts` oraya konursa sunucu açılışında ve `/mp security integrity` çıktısında onaysız (NEW) script olarak görünür. Script'leri bilgisayarındaki ayrı bir klasörde düzenleyip tanım dosyasını oraya koy.

## İçerik nasıl üretiliyor

Üretim iki parçalıdır:
