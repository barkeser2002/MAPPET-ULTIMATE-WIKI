# knullarmy.js — callArmy() (satır 452)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function callArmy(c, s, a, n)
{
    var name = s.getName();

    if (a.ritual) return "[cRitüel zaten sürüyor.";

    var current = soldiersOf(c, name).length;

    if (current + n > MAX_ARMY) return "[cOrdu sınırı: " + MAX_ARMY + " (şu an " + current + ").";

    var h = horizontalLook(s);
    var p = s.getPosition();
    var cx = p.x + h.x * 8;
    var cz = p.z + h.z * 8;
    var gy = groundY(s.getWorld(), cx, p.y, cz);

    if (gy === null) return "[cÖnünde uygun zemin yok. Başka yöne bak.";

    a.size = Math.max(a.size, 1);
    a.ritual = { x: cx, y: gy, z: cz, t: 0, queue: buildQueue(n), n: n, spawned: 0 };

    ensureLoop(c);

    return "[4Karanlık Çağrı başladı...";
}
```
