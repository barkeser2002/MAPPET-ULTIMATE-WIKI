# IScriptFactory

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](index.md) · [sonraki](index-3.md)

## Arayüz

- [`createUI`](createUI.md): Yeni bir arayüz kurucusu döndürür
- [`createAthenaUI`](createAthenaUI.md): AthenaRP istemcisinin çizdiği tuval ekranı için kurucu (IAthenaUIBuilder) döndürür (yeni sürüm)
- [`getUI`](getUI.md): Mappet panelindeki UI editöründe kaydedilmiş arayüzü yükler; bu kimlikte arayüz yoksa `null` döner (yeni sürüm)

## Ad ile oyun nesneleri

- [`getParticleType`](getParticleType.md): Parçacık türünü adıyla bulur; sonuç `spawnParticles` çağrılarına verilir
- [`getPotion`](getPotion.md): İksir etkisini adıyla bulur; sonuç `applyPotion`, `hasPotion` ve `removePotion` çağrılarına verilir
- [`getMappetEntity`](getMappetEntity.md): Ham Minecraft varlığını Mappet varlığına çevirir

## Paylaşılan veri

- [`get`](get.md): Scriptler arası ortak bellekten değer okur; yoksa `null`
- [`set`](set.md): Scriptler arası ortak belleğe değer yazar

## Sayı ve metin

- [`random`](random.md): Rastgele ondalık sayı üretir; üst sınır dahil değildir
- [`style`](style.md): Renk ve biçim adlarını Minecraft biçim kodlarına (`§...`) çevirir
- [`format`](format.md): Java'nın `String.format` kurallarıyla metin üretir: `%s` metin, `%d` tam sayı, `%.1f` tek ondalık
- [`dump`](dump.md): Java nesnesinin alanlarını ve yöntemlerini metin olarak döker
- [`getLogger`](getLogger.md): Mappet günlüğüne yazan nesneyi döndürür
