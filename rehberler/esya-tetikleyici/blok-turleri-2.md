# Rehber: Tetikleyici blokları: komut, morph, olay, script

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](blok-turleri.md)

## Morph blokları

`morph` ve `save_morph` bloklarında hedef seçilir: subject (arşivde 5.413 blok), object (49), oyuncu (22), NPC (2). Subject neredeyse her zaman eşyayı kullanan kişidir; `AttackEntity` içinde ise vurulandır, yani "vurduğumu dönüştür" eşyası hiçbir ek ayar gerektirmez.

## Sıklık

Her blokta `Frequency` ayarı vardır: blok, tetikleyicinin her kaçıncı çalışmasında devreye gireceğini söyler. 1 her seferinde demektir. `OnHolderTick` gibi her tick çalışan tetikleyicide 20 yazarsan blok saniyede bir çalışır. Arşivde bir tanesi dışında bütün bloklarda değer 1'dir.

## Hangisini seçmeli

- Tek satırlık iş (iksir etkisi, ses, ışınlanma): komut bloğu.
- Sabit bir görünüme geçiş: morph bloğu. Geri dönüş gerekiyorsa `save_morph`.
- Koşul, bekleme süresi, hedef seçimi, döngü: script bloğu, bkz. [scripti eşyaya bağlama](scripti-baglama.md).

Kaynak scriptler: [`KilikDegistirflex.js`](../../scripts/KilikDegistirflex/index.md), [`TP.js`](../../scripts/TP/index.md), `ban_ac.js`
