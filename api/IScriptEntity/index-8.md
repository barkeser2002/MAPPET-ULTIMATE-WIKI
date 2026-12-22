# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 8/10 · [önceki](index-7.md) · [sonraki](index-9.md)

## Görünüm ve morph

- [`getMorph`](getMorph.md): Varlığın morph'unu döndürür; morph yoksa `null`
- [`setMorph`](setMorph.md): Oyuncunun ya da Mappet NPC'sinin görünümünü değiştirir (Blockbuster aktöründe de çalışır)
- [`displayMorph`](displayMorph.md): Varlığa bağlı geçici bir morph gösterir; varlıkla birlikte hareket eder
- [`setInvisible`](setInvisible.md): Varlığı görünmez yapar ya da görünür kılar
- [`swingArm`](swingArm.md): Kol sallama animasyonu oynatır

## İksir ve özellikler

- [`applyPotion`](applyPotion.md): İksir etkisi verir (yalnızca canlılara)
- [`hasPotion`](hasPotion.md): Varlıkta bu iksir etkisi var mı, söyler
- [`removePotion`](removePotion.md): Tek bir iksir etkisini kaldırır
- [`clearPotions`](clearPotions.md): Bütün iksir etkilerini kaldırır
- [`setModifier`](setModifier.md): Canlının bir özelliğine (attribute) ek değer koyar; değer temel değere **eklenir**
- [`getModifier`](getModifier.md): `setModifier` ile konan değeri döndürür; yoksa 0
- [`removeModifier`](removeModifier.md): `setModifier` ile konan tek bir eki kaldırır
- [`removeAllModifiers`](removeAllModifiers.md): `setModifier` ile konan bütün özellik eklerini kaldırır

## Binme ve tasma

- [`mount`](mount.md): Bu varlığı başka bir varlığa bindirir
- [`dismount`](dismount.md): Bindiği varlıktan indirir
- [`getMount`](getMount.md): Bindiği varlığı döndürür; binmiyorsa `null`
- [`setLeashHolder`](setLeashHolder.md): Bu varlığı `leashHolder` tutuyormuş gibi tasmaya bağlar
- [`getLeashHolder`](getLeashHolder.md): Tasmayı tutan varlığı döndürür; bağlı değilse `null`
- [`clearLeashHolder`](clearLeashHolder.md): Tasmayı çözer
- [`getLeashedEntities`](getLeashedEntities.md): Bu varlığın tasmayla tuttuğu varlıkların listesini döndürür
