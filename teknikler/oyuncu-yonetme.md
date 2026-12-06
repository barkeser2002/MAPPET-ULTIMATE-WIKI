# Oyuncuyu sahnede yönetme

[← Teknikler](index.md) · [← Master](../wiki.md)

Bir oyuncuyu sahne süresince scriptin istediği yerde ve yönde tutmak için her tick:

```javascript
pl.setPosition(x, y, z);
pl.setFallDistance(0);              // havadan inince düşme hasarı olmasın
pl.setRotations(pitch, yaw, yaw);   // pitch, yaw, yawHead
```

## Yön hesabı
- Hedefe bakan yaw: `Math.atan2(-dx, dz) * 180 / Math.PI` (`dx`, `dz` = hedef eksi kendisi).
- Yaw'dan ileri vektör: `{ x: -Math.sin(rad), z: Math.cos(rad) }`. Efektleri yumruğun ucu gibi noktalara koymak için kullanılır.

## Sahne boyunca koruma
- `resistance` iksiri (amplifier 4) sahneden biraz uzun verilir, bitişte kaldırılır.
- Baygınlık: `blindness` ve yüksek `slowness`.

## Bitişte geri alma
Morph, iksirler ve state kilidi tek bir toparlama fonksiyonunda geri alınır; normal bitiş, iptal, oyuncunun çıkması ve hata aynı fonksiyona düşer.

## Dikkat
- dovus.js hızı sıfırlamak için `setVelocity(0, 0, 0)` dener; bu ad Javadoc'ta yok ve çağrı atlanır. Belgeli ad [`IScriptEntity.setMotion`](../api/IScriptEntity/setMotion.md).
- Yalnızca yerinde tutmak yetiyorsa [`IScriptEntity.lockPosition`](../api/IScriptEntity/lockPosition.md) ve `lockRotation` daha basittir.

Örnek: dovus.js [dovusBaslat()](../root-scripts/dovus/dovusBaslat-3.md), [dovusBitir()](../root-scripts/dovus/dovusBitir.md). API: [`IScriptEntity.setPosition`](../api/IScriptEntity/setPosition.md), [`IScriptEntity.setRotations`](../api/IScriptEntity/setRotations.md), [`IScriptEntity.setFallDistance`](../api/IScriptEntity/setFallDistance.md), [`IScriptEntity.applyPotion`](../api/IScriptEntity/applyPotion.md).
