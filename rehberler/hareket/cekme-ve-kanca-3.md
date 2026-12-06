# Rehber: Çekme ve kanca

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cekme-ve-kanca-2.md)

Aynı hedefe iki zincir atılmasın diye hedefin kimliğiyle bir kilit anahtarı [geçici belleğe](../veri-saklama/gecici-bellek.md) yazılır.

Kaynak script hızın oyuncuya ulaşması için `p.getMinecraftPlayer().field_70133_I = true` satırını da yazar (hız değişti bayrağı). Bu wiki'deki Mappet sürümünde oyuncuya `setMotion` zaten hız paketi yollar; oyuncu olmayan varlıklarda aynı etkiyi `addMotion` verir. Alan adlarıyla uğraşmak gerekirse bkz. [Java sınıfları](../java/java-type.md).

Zinciri göstermek için iki nokta arasına birkaç tick'te bir parçacık dizilir, bkz. [parçacık çizgisi](../efektler/parcacik-cizgisi.md).

Kaynak scriptler: `cekim_kuyusu.js`, [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md)
