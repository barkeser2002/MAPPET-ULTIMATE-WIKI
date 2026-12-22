# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 6/10 · [önceki](index-5.md) · [sonraki](index-7.md)

## Durum denetimi

- [`isSneaking`](isSneaking.md): Eğiliyor mu (Shift), söyler
- [`isSprinting`](isSprinting.md): Koşuyor mu, söyler
- [`isInWater`](isInWater.md): Suda mı, söyler
- [`isInLava`](isInLava.md): Lavda mı, söyler
- [`isInBlock`](isInBlock.md): Verilen bloğun içinde mi durduğunu söyler
- [`isInArea`](isInArea.md): İki köşe arasındaki kutuya değiyor mu, söyler
- [`isEntityInRadius`](isEntityInRadius.md): Başka bir varlık verilen yarıçapın içinde mi, söyler
- [`getTicks`](getTicks.md): Varlığın yüklendiğinden beri geçen tick sayısını döndürür; oyuncu yeniden girince ya da chunk yeniden yüklenince 0'dan başlar
- [`getCombinedLight`](getCombinedLight.md): Durduğu yerin gök ışığı ile blok ışığını tek sayıda döndürür
- [`getWidth`](getWidth.md): Çarpışma kutusunun genişliğini (derinliği de aynıdır) döndürür
- [`getHeight`](getHeight.md): Çarpışma kutusunun yüksekliğini döndürür
- [`getBoundingBox`](getBoundingBox.md): Çarpışma kutusunu ScriptBox olarak döndürür
