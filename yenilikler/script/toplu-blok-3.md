# Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](toplu-blok-2.md) · [sonraki](toplu-blok-4.md)

### `replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, INBTCompound tileData, Vector3d pos1, Vector3d pos2)` — `IScriptWorld`

Eşleşen bloklara `newBlock` ve `tileData` ile tile entity yazar. Hacim kontrolü `force = false`. Dönüş: yok.

### `replaceBlocks(IScriptBlockState blockToBeReplaced, IScriptBlockState newBlock, INBTCompound tileData, Vector3d pos1, Vector3d pos2, boolean force)` — `IScriptWorld`

Aynı. `force = true` kontrolü atlar. Dönüş: yok.

```js
function main(c) {
    // Kutudaki taşları çimene çevir (yalnızca taş olanlar değişir)
    c.getWorld().replaceBlocks(
        mappet.createBlockState("minecraft:stone", 0),
        mappet.createBlockState("minecraft:grass", 0),
        mappet.vector3(0, 60, 0),
        mappet.vector3(20, 70, 20)
    );
}
```

Not: Eski scriptlerdeki yarıçaplı biçim (`replaceBlocks(eski, yeni, konum, yaricap)` ve `tileData` alan hâli) tanım dosyasında yoktur ama çağrılınca çalışır: verilen noktanın çevresindeki küre içinde eşleşen blokları değiştirir. Bu biçim `force` almaz.

## Sınır ve force

Hacim sınırı iki ayarla kontrol edilir (`Mappet.java`):

| Ayar (McLib yolu) | Tür | Varsayılan | Aralık | Taraf |
|---|---|---|---|---|
| `scripts.max_fill_volume` | tamsayı | `1000000` | `0` – `Integer.MAX_VALUE` | sunucu |
| `scripts.max_fill_volume_enforce` | evet/hayır | `false` | — | sunucu |

- `max_fill_volume = 0` sınırsız demektir.
- Ayar ekranında **Scriptler** bölümünde **Doldurma boyutu sınırı** ve **Çok büyük doldurmaları durdur** adlarıyla görünürler.
- Komut yoktur; ayar yalnızca yapılandırma ekranından ya da config dosyasından değişir.
