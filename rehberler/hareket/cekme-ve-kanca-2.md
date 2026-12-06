# Rehber: Çekme ve kanca

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cekme-ve-kanca.md)

Görüş hattı: zincirin ya da çekimin duvardan geçmemesi için iki nokta arasına blok ışını at. Bu biçim dünyadan çağrılır ve altı koordinat alır:

```javascript
function chainBlocked(world, a, b)
{
    var iz = world.rayTraceBlock(a.x, a.y, a.z, b.x, b.y, b.z);

    return !!(iz && iz.isBlock());
}
```

Kanca başlamadan önce ve her tick `chainBlocked(world, cekenNokta, cekilenNokta)` sorar; araya blok girdiyse zincir bırakılır. Aynı işlev [bakış konisi](../hedefleme/bakis-konisi.md) ile seçilen hedefin duvar arkasında olup olmadığını anlamak için de kullanılır.

Scriptin döngüyü bitirdiği diğer durumlar iyi bir kontrol listesidir:

- İki oyuncudan biri çıktı, öldü ya da başka boyuta geçti.
- Çekilen oyuncu eğildi (kurtulma yolu olarak bırakılmış).
- Mesafe menzili aştı ya da süre doldu (40 tick).
- Çekilen 6 tick boyunca neredeyse hiç ilerlemedi (bir yere takıldı).

Aynı hedefe iki zincir atılmasın diye hedefin kimliğiyle bir kilit anahtarı [geçici belleğe](../veri-saklama/gecici-bellek.md) yazılır.

Kaynak script hızın oyuncuya ulaşması için `p.getMinecraftPlayer().field_70133_I = true` satırını da yazar (hız değişti bayrağı). Bu wiki'deki Mappet sürümünde oyuncuya `setMotion` zaten hız paketi yollar; oyuncu olmayan varlıklarda aynı etkiyi `addMotion` verir. Alan adlarıyla uğraşmak gerekirse bkz. [Java sınıfları](../java/java-type.md).

Zinciri göstermek için iki nokta arasına birkaç tick'te bir parçacık dizilir, bkz. [parçacık çizgisi](../efektler/parcacik-cizgisi.md).

Kaynak scriptler: `cekim_kuyusu.js`, `zincirkanca.js`
