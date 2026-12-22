# teknolojiamasyali.js — beam() (satır 198)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// bağlantı ışını: kullanıcıdan hedefe veri akışı
function beam(ex, a, b, t, col)
{
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (d > 48 || d < 0.5) return;

    var n = clamp(Math.round(d), 4, 18);

    for (var i = 1; i <= n; i++)
    {
        var f = ((i + (t % 6) / 6) / (n + 1)) % 1;

        pc(ex, a.x + dx * f, a.y + dy * f, a.z + dz * f, i % 3 === 0 ? C_WHITE : col);
    }
}
```
