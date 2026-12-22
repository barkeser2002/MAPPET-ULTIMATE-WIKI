# Örnek: Günlük programı olan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](gunluk-program-2.md)

## Ayarlar

- `PROGRAM`: saat, iş adı, koordinat ve söz. Küçük saatten büyüğe sırala.
- `HIZ`: yürüme hızı.
- `GEC_KALMA_SN`: varamazsa ne zaman ışınlanacağı.

## Nasıl çalışır, nelere dikkat

- Bir oyun saati 50 saniyedir. Bir günde 20 dakika olduğunu düşünerek arası çok kısa olan işler yazma.
- Yürüyüş görevi haritayla birlikte kaydedilmez; bölge yeniden yüklenince `getTicks()` sıfırdan başlar, script bunu görüp görevi yeniden verir.

## Geliştirme fikirleri

- Gece evdeyken `setInvisible` ile gizle.
- Dükkândayken tıklanınca `/mp crafting open` ile üretim masası aç.

## İlgili sayfalar

[NPC davranışı](../../rehberler/npc/npc-davranis.md) · [zaman çizelgesi](../../teknikler/zaman-cizelgesi.md) · [IScriptNpc](../../api/IScriptNpc/index.md)
