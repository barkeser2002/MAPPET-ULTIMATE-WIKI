# Rehber: İksir etkileri

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](iksir-etkileri.md)

```javascript
function hucumAc(p)   { p.applyPotion(mappet.getPotion("speed"), 99999 * 20, 5, false); }
function hucumKapat(p) { p.removePotion(mappet.getPotion("speed")); }
```

Komutta süre saniye, API'de tick'tir. Çok uzun süre verip elle kaldırmak daha az kod ister ama oyuncu kapatmadan çıkarsa ya da script hata verirse etki oyuncuda kalır. Kısa süre ve yenileme kalıbı bu yüzden daha güvenlidir.

Dikkat edilecekler:

- `removePotion` etkiyi kimin verdiğine bakmaz. Oyuncunun iksirle aldığı gece görüşünü de siler. Yalnızca kendi verdiğini kaldırmak istiyorsan verdiğini state'te işaretle ve yalnızca işaret varsa kaldır.
- Yüksek seviyeler tuhaf sonuç verir: zıplama 128 ve üstü zıplamayı engeller, yavaşlık 6 oyuncuyu neredeyse durdurur.
- Etkiler oyuncu ölünce silinir. Açık kalması gerekenleri `player_respawn` tetikleyicisinde yeniden ver.
- Parlama (`glowing`) duvar arkasından görünürlük sağlar; yetki gerektiren bir özellik olarak ele al.

Kaynak scriptler: `amasyalihile.js`, [`codemandeath.js`](../../root-scripts/codemandeath/index.md), `dashh.js`, `deneme3.js`, [`potion_rain.js`](../../root-scripts/potion_rain/index.md)
