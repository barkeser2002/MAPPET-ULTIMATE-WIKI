# HasarAlmamaPolat.js — mermiTehdidi() (satır 311)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu mermi beni vuracak mı? Vuracaksa mermiyle aramdaki en yakın geçiş bilgisini döndürür:
// { cx, cz: mermi yanımdan geçerken bana göre yatay konumu, mx, mz: mermi yatay hızı }
function mermiTehdidi(p, e)
{
    var m = e.getMotion();
    var v2 = m.x * m.x + m.y * m.y + m.z * m.z;

    if (v2 < MERMI_MIN_HIZ * MERMI_MIN_HIZ)
    {
        return null; // duruyor (saplanmış ok vb.) ya da çok yavaş
    }

    var ep = e.getPosition();
    var pp = p.getPosition();

    // Mermi - ben (vücut ortası) göreli konumu
    var rx = ep.x - pp.x;
    var ry = ep.y - (pp.y + 0.9);
    var rz = ep.z - pp.z;

    // En yakın geçiş anı (tick): negatifse mermi benden uzaklaşıyor
    var t = -(rx * m.x + ry * m.y + rz * m.z) / v2;

    if (t < 0 || t > MERMI_UFUK_TICK)
    {
        return null;
    }

    var cx = rx + m.x * t;
    var cy = ry + m.y * t;
    var cz = rz + m.z * t;

    if (Math.sqrt(cx * cx + cy * cy + cz * cz) > MERMI_ISABET)
    {
        return null; // yanımdan yeterince uzaktan geçecek
    }

    return { cx: cx, cz: cz, mx: m.x, mz: m.z };
}
```
