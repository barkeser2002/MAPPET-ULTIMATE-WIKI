# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/10 · [önceki](index-2.md) · [sonraki](index-4.md)

## Konum ve hareket

- [`getPosition`](getPosition.md): Varlığın konumunu ScriptVector olarak döndürür (`x`, `y`, `z`)
- [`setPosition`](setPosition.md): Varlığı aynı dünyada verilen noktaya ışınlar
- [`getMotion`](getMotion.md): Varlığın sunucudaki hız vektörünü döndürür (tick başına blok)
- [`setMotion`](setMotion.md): Varlığın hızını değiştirir
- [`addMotion`](addMotion.md): Varlığın sunucudaki hızına ekler
- [`moveTo`](moveTo.md): Varlığı verilen sürede hedefe kaydırır; geçişin biçimini `interpolation` belirler
- [`lockPosition`](lockPosition.md): Varlığı verilen noktada tutar; `unlockPosition` çağrılana kadar yerinden ayrılamaz
- [`unlockPosition`](unlockPosition.md): `lockPosition` ile konan konum kilidini kaldırır
- [`isPositionLocked`](isPositionLocked.md): Konum kilidi açık mı, söyler
- [`getDimension`](getDimension.md): Bulunduğu boyutun numarasını döndürür: 0 normal dünya, -1 Nether, 1 End
- [`setDimension`](setDimension.md): Varlığı başka boyuta gönderir
- [`getWorld`](getWorld.md): Varlığın bulunduğu dünyayı döndürür
- [`getFallDistance`](getFallDistance.md): Son yere basıştan beri düşülen blok sayısını döndürür
- [`setFallDistance`](setFallDistance.md): Düşme mesafesini değiştirir. 0 vermek düşme hasarını sıfırlar; ışınlama ve fırlatmadan sonra kullanılır
- [`isOnGround`](isOnGround.md): Yerde mi, söyler

## Konum ve hareket (devam)

- [`setSpeed`](setSpeed.md): Canlının temel yürüme hızını değiştirir
