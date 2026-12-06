# Bakılan oyuncuyu seçme

[← Teknikler](index.md) · [← Master](../wiki.md)

Scripti çalıştıranın baktığı oyuncuyu bulmak için. Tam isabet gerekmez; biraz yanına bakılsa da tutar.

## Sıra
1. Tetikleyici bir varlık verdiyse o kullanılır: `c.getObject()` oyuncuysa ve çalıştıran değilse hedef odur.
2. Değilse çevredeki oyuncular bakış doğrusuna göre puanlanır.

```javascript
var q = p.getPosition(), l = p.getLook(), h = p.getEyeHeight();
var L = w.getEntities(q.x, q.y, q.z, MENZIL);
for (var i = 0; i < L.size(); i++) {
    var e = L.get(i);
    if (!e.isPlayer() || e.isSame(p)) continue;
    var ep = e.getPosition();
    var vx = ep.x - q.x, vy = ep.y + 1.0 - (q.y + h), vz = ep.z - q.z;
    var t = vx * l.x + vy * l.y + vz * l.z;             // bakış boyunca uzaklık
    if (t < 0.4 || t > MENZIL) continue;
    var px = vx - l.x * t, py = vy - l.y * t, pz = vz - l.z * t;
    var sapma = Math.sqrt(px * px + py * py + pz * pz);
    if (sapma > 1.6 + t * 0.08) continue;               // uzakta tolerans artar
    // en küçük (sapma + t * 0.02) kazanır
}
```

## Dikkat
- Engel denetimi yok; duvar arkasındaki oyuncu da seçilir.
- `getEntities` Java listesi döndürür: `size()` ve `get(i)` kullanılır.
- Tam isabetle seçim için [`IScriptEntity.rayTrace`](../api/IScriptEntity/rayTrace.md).

Örnek: dovus.js [hedefBulOyuncu()](../root-scripts/dovus/hedefBulOyuncu.md). API: [`IScriptEvent.getObject`](../api/IScriptEvent/getObject.md), [`IScriptWorld.getEntities`](../api/IScriptWorld/getEntities.md), [`IScriptEntity.getLook`](../api/IScriptEntity/getLook.md).
