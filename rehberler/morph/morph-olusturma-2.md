# Rehber: Morph oluşturma ve uygulama

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](morph-olusturma.md)

Dikkat edilecekler:

- Bozuk NBT metninde `createMorph` `null` döndürebilir ya da hata fırlatır. Kullanıcıdan gelen metni `try/catch` içinde dene ve sonucu `null` ile sına.
- Aynı morph nesnesini birden çok varlığa vermek yerine her biri için metinden yeniden üret; nesne paylaşılırsa birinde yapılan değişiklik diğerine yansıyabilir.
- NPC'de `npc.setMorph(morph)` NPC'nin o anki durumundaki morph'u değiştirir ve yakındaki oyunculara bildirir.
- Morph'u arayüzde göstermek için bkz. [önizleme](../arayuz/onizleme.md). Sıkça yedekleyip geri yükleme için bkz. [morph yedekleme](../../teknikler/morph-yedekle.md).

Kaynak scriptler: `hologram2.js`, `HologramByPolat.js`, `kilik.js`, `lokipaket.js`, `eldrixkilik.js`
