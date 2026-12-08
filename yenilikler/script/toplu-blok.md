# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](toplu-blok-2.md)

Script'ten tek çağrıyla çok sayıda blok değiştiren üç metot. Harita yapımcısı ve script yazarı kullanır. Büyük bir alan istemeden doldurulmasın diye bir hacim sınırı vardır; sınırı aşan çağrı ya loglanır ya da hata verir. Sınır aşıldığında `force` ile bilerek onaylanabilir.

## Nasıl kullanılır

- Üç metot `c.getWorld()` ile alınan `IScriptWorld` üzerinde çalışır.
- Blok durumu `mappet.createBlockState(id, meta)` ile oluşturulur.
- Her metotta iki koordinat çifti verilir; hangisinin küçük olduğu önemli değildir (kod min/max alır). Uç noktalar dahildir.
- Hacim = `(|x2-x1|+1) * (|y2-y1|+1) * (|z2-z1|+1)` (`BlockVolume.of`). Örnek: `-3..3` arası x ve z için 7 * 7 = 49 blok (y tek katman ise).
- `force` verilmezse `false` kabul edilir. Sınır aşılırsa davranış için aşağıdaki "Sınır" bölümüne bak.

| Metot | Ne yapar |
|---|---|
| `fill` | Kutudaki her bloğu verilen blok durumuyla değiştirir. |
| `fillTileEntities` | Kutudaki her bloğu verilen blok durumu ve tile entity verisiyle yazar. |
| `replaceBlocks` (iki köşe) | Kutudaki yalnızca `blockToBeReplaced` ile aynı olan blokları `newBlock` ile değiştirir. |
| `replaceBlocks` (iki köşe + tileData) | Aynısı, yeni blok için tile entity verisi de yazar. |

## Script API

### `fill(IScriptBlockState state, int x1, int y1, int z1, int x2, int y2, int z2)` — `IScriptWorld`

Kutuyu `state` ile doldurur. Hacim kontrolü `force = false` ile çalışır. Dönüş: yok.

### `fill(IScriptBlockState state, int x1, int y1, int z1, int x2, int y2, int z2, boolean force)` — `IScriptWorld`

Aynı. `force = true` hacim kontrolünü atlar. Dönüş: yok.
