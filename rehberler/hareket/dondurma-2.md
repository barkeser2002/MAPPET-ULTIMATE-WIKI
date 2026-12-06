# Rehber: Dondurma: konum ve bakış kilidi

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dondurma.md)

Bu dizi aynı tick içinde çalıştığı için oyuncu (0, 0, 0)'a gitmez; yalnızca kayıtlı kilit değerleri temizlenir. Yine de sıranın bozulmaması gerekir: son iki satır silinirse oyuncu dünyanın sıfır noktasına ışınlanır.

Kilit yerine yumuşak seçenekler:

- Yavaşlatma: `hedef.applyPotion(mappet.getPotion("slowness"), 60, 6, false)` oyuncuyu neredeyse durdurur ama bakışı serbesttir.
- NPC'de `npc.setAIEnabled(false)` yapay zekâyı durdurur, bkz. [NPC rehberleri](../npc/index.md).
- Yalnızca bakışı sabitlemek için `lockRotation` tek başına yeter; oyuncu yürür ama kamerası dönmez.

Kaynak scriptler: `DeicideFreeze.js`, `DeicideUnFreeze.js`, `deicideye.js`, `deicideyes.js`, `KafaEyByPolat.js`, `itaatamasyali.js`, `sylox.js`
