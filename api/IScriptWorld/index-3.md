# IScriptWorld

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](index-2.md) · [sonraki](index-4.md)

## Efekt

- [`spawnParticles`](spawnParticles.md): Parçacık çıkarır
- [`displayMorph`](displayMorph.md): Dünyada sabit bir noktada geçici morph gösterir
- [`explode`](explode.md): Patlama oluşturur
- [`shootBBGunProjectile`](shootBBGunProjectile.md): Verilen noktadan, verilen yöne Blockbuster silah mermisi atar

## Oyun sesleri

- [`playSound`](playSound.md): Oyun sesini verilen noktadan bütün oyunculara çalar; uzaktakiler kısık duyar ya da duymaz
- [`stopSound`](stopSound.md): Belirli bir oyun sesini bütün oyuncularda keser
- [`stopAllSounds`](stopAllSounds.md): Bütün oyun seslerini bütün oyuncularda keser

## Zaman, hava ve kurallar

- [`getTime`](getTime.md): Günün saatini tick olarak döndürür (`/time set` değeri)
- [`setTime`](setTime.md): Günün saatini ayarlar: 1000 sabah, 6000 öğle, 13000 gece, 18000 gece yarısı
- [`getTotalTime`](getTotalTime.md): Dünyanın toplam yaşını tick olarak döndürür
- [`isRaining`](isRaining.md): Yağmur yağıyor mu, söyler
- [`setRaining`](setRaining.md): Yağmuru başlatır ya da durdurur
- [`getGameRule`](getGameRule.md): Oyun kuralının değerini döndürür: `true`/`false`, sayı ya da metin
- [`setGameRule`](setGameRule.md): Oyun kuralını değiştirir
- [`getDimensionId`](getDimensionId.md): Dünyanın boyut numarasını döndürür: 0 normal dünya, -1 Nether, 1 End
- [`getMappetDimensionId`](getMappetDimensionId.md): Dünyanın Mappet boyutu kimliğini döndürür (yeni sürüm)
- [`getMinecraftWorld`](getMinecraftWorld.md): Ham Minecraft dünya nesnesini döndürür
