# knullarmy.js — focusTarget() (satır 358)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function focusTarget(c, s, a)
{
    var look = s.getLook();
    var len = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);

    if (len < 0.001) return "[cYön alınamadı.";

    var lx = look.x / len, ly = look.y / len, lz = look.z / len;
    var sp = s.getPosition();
    var best = null;
    var bestDot = 0.97;    // ~14 derece
    var list = players(c);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];
        var n = e.getName();

        if (n === s.getName() || a.allies[n]) continue;
        if (e.getDimension() !== s.getDimension()) continue;

        var p = e.getPosition();
        var vx = p.x - sp.x, vy = (p.y + 1.0) - (sp.y + 1.5), vz = p.z - sp.z;
        var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

        if (d < 1 || d > 50) continue;

        var dot = (vx * lx + vy * ly + vz * lz) / d;

        if (dot > bestDot) { bestDot = dot; best = e; }
    }

    if (best === null)
    {
        if (a.focus)
        {
            var old = a.focus;

            a.focus = null;
            return "[7Hedef bırakıldı (" + old + ").";
        }

        return "[cBaktığın yönde hedef yok.";
    }

    a.focus = best.getName();
    a.mode = "charge";

    best.executeCommand('title @s actionbar {"text":"Karanlık ordu seni işaretledi!","color":"dark_red","bold":true}');
    best.executeCommand("playsound minecraft:entity.wither.ambient hostile @s ~ ~ ~ 0.8 0.5");

    return "[4Hedef kilitlendi: [c" + a.focus;
}
```
