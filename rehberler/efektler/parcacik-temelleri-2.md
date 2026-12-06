# Rehber: Parçacık temelleri

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](parcacik-temelleri.md)

```javascript
world.spawnParticles(p, tur, true, x, y, z, 10, 0.1, 0.1, 0.1, 0.01);
```

Bu, yalnızca gücü kullananın gördüğü nişan işaretleri ve ipuçları için kullanışlıdır.

Adet 0 özel bir durumdur: tek parçacık çıkar ve yayılım değerleri yön ya da renk olarak okunur. Renkli toz bu yolla boyanır, bkz. [gökkuşağı renk](gokkusagi-renk.md).

Dikkat edilecekler:

- Her çağrı bir ağ paketidir. Tick başına yüzlerce çağrı yakındaki oyuncuların kare hızını düşürür. Nokta sayısını ayar olarak tut ve döngüyü 2 ya da 3 tick'te bir çalıştır.
- Uzun süren efektlere bitiş koy (tick sayacı ya da state bayrağı), bkz. [süreli etki](../zamanlama/sureli-etki.md).
- Blok kırılma tozu gibi ek değer isteyen türlerde sona sayı eklenir; örneği `/particle` komutuyla denemek daha kolaydır, bkz. [komut çalıştırma](../sohbet-ve-komut/komut-calistirma.md).

Kaynak scriptler: `bifrost.js`, `pentagram.js`, `havalinis.js`, `cekim_kuyusu.js`, [`rekaell.js`](../../root-scripts/chroma_trail/index.md)
