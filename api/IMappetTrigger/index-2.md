# IMappetTrigger

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](index.md)

## Okuma

- [`getName`](getName.md): Tetiğin adını döndürür; Forge tetiğinde olayın sınıf adıdır
- [`list`](list.md): Tetikteki bütün adımları çalışma sırasıyla, NBT olarak döndürür
- [`keys`](keys.md): Scriptlerin eklediği adımların `key` adlarını döndürür
- [`has`](has.md): Bu `key` ile eklenmiş bir script adımı var mı, söyler
- [`get`](get.md): Bu `key` ile eklenmiş adımın kopyasını NBT olarak döndürür; yoksa `null`

## Değiştirme ve silme

- [`update`](update.md): Adımın yalnız yazdığın alanlarını değiştirir, ötekiler kalır
- [`remove`](remove.md): Bu `key` ile eklenmiş adımı siler; böyle bir adım yoksa `false` döner
- [`clear`](clear.md): Scriptlerin bu tetiğe eklediği bütün adımları siler ve kaç adım silindiğini döndürür
