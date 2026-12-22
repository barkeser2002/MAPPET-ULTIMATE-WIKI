# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](dts-3.md) · [sonraki](dts-5.md)

## VS Code'da kullanım

Mappet hazır bir `jsconfig.json` vermez; aşağıdakiler VS Code için öneridir.

- Yöntem 1 (önerilen): script dosyasının başına `/// <reference path="mappet.d.ts" />` ekle. Komutun başarı mesajı da bu satırı ve `.d.ts` dosyasının script'in yanında durmasını söyler.
- Yöntem 2 (öneri): script'leri düzenlediğin çalışma klasörüne bir `jsconfig.json` koy. Sunucudaki `mappet/scripts` klasörüne koyma: orada her `.json` dosyası bir script sayılır ve listede boş bir `jsconfig` script'i görünür. Çalışma klasöründeki `jsconfig.json` sayesinde her `.js` dosyasında tanımlar ayrıca eklenmeden yüklenir:

```json
{
  "compilerOptions": { "checkJs": true, "target": "es5" },
  "include": ["*.js", "mappet.d.ts"]
}
```

Örnekler ES5 (Nashorn) ile yazılır: `var` ve `function`. `let` ve `const` yeni sürümde çalışır; ok fonksiyonu ve şablon dizesi kullanılmaz.

## Ayarlar ve komutlar

| Komut | Sözdizimi | Argüman | Açıklama |
|---|---|---|---|
| `/mp script dts` | `/mp script dts` | yok | `config/mappet/mappet.d.ts` dosyasını yazar |

Komut `CommandScript` içinde kayıtlıdır. Üst komut `CommandMappet` yetki seviyesini `2` döndürür. Ayar anahtarı yoktur.
