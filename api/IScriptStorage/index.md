# IScriptStorage

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Script'in kendi kalıcı deposu: metin, sayı ve `true`/`false` saklar. Sunucu yeniden başlasa da kalır ve başka scriptlerle paylaşılmaz.

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu sınıf yoktur.

- Nasıl alınır: `c.getStorage()`
- Ayrıca bak: [Yeni sürüm: kalıcı depolama](../../yenilikler/script/depolama.md)

## Yazma

- [`set`](set.md): Değeri kaydeder: metin, sayı ya da `true`/`false`
- [`remove`](remove.md): Anahtarı siler; yoksa bir şey yapmaz
- [`clear`](clear.md): Bu script'in bütün kayıtlarını siler

## Okuma

- [`get`](get.md): Değeri kendi türünde döndürür; yoksa `null`
- [`getString`](getString.md): Değeri metin olarak döndürür; yoksa boş metin
- [`getNumber`](getNumber.md): Değeri sayı olarak döndürür; yoksa ya da sayı değilse 0
- [`getBoolean`](getBoolean.md): Değeri `true` ya da `false` olarak döndürür; yoksa `false`
- [`has`](has.md): Bu anahtarda kayıt var mı, söyler
- [`getKeys`](getKeys.md): Bütün anahtarları alfabetik sırayla liste olarak döndürür
