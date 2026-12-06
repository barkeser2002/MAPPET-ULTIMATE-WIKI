# Parçacık şekilleri

[← Teknikler](index.md) · [← Master](../wiki.md)

Tek tek parçacık çağrılarını şekle çeviren küçük yardımcılar. Hepsi aynı çekirdeği kullanır:

```javascript
function fx(w, ad, x, y, z, adet, dx, dy, dz, hiz) {
    var t = mappet.getParticleType(ad);
    if (t) w.spawnParticles(t, true, x, y, z, adet, dx, dy, dz, hiz);
}
```

## Şekiller
- Yatay halka: `a = a0 + i * 2π / adet`, nokta `(cx + cos(a) * r, cy, cz + sin(a) * r)`. `a0` tick'le artarsa halka döner, `r` artarsa şok dalgası olur. [halkaY()](../root-scripts/dovus/halkaY.md)
- Dik halka (vuruş yönüne dik durur): yön `(nx, nz)` için yan vektör `(-nz, nx)`; nokta `(cx + rx * cos(a) * r, cy + sin(a) * r, cz + rz * cos(a) * r)`. [halkaDik()](../root-scripts/dovus/halkaDik.md)
- Küre yüzeyi: `u = rnd(-1, 1)`, `a = rnd(0, 2π)`, `s = sqrt(1 - u * u)`; nokta `(r * s * cos(a), r * u, r * s * sin(a))`. [kureFx()](../root-scripts/dovus/kureFx.md)
- Çizgi: iki nokta arası `adim` aralıklarla doldurulur (en çok 50 nokta). [cizgi()](../root-scripts/dovus/cizgi.md)
- Zemin çatlağı: merkezden rastgele açılarda, 0.5 blok aralıklı koyu toz noktaları. [catlak()](../root-scripts/dovus/catlak.md)

Şekil noktalarında `adet = 1`, yayılma ve hız 0 verilir; nokta yerinde durur.

Bileşik efektler: [darbe()](../root-scripts/dovus/darbe.md) (4 kademe), [yereVurus()](../root-scripts/dovus/yereVurus.md). Renkli nokta için: [renkli toz](renkli-toz.md). API: [`IScriptFactory.getParticleType`](../api/IScriptFactory/getParticleType.md), [`IScriptWorld.spawnParticles`](../api/IScriptWorld/spawnParticles.md).
