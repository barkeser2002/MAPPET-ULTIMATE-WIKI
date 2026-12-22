# Çalışma O13: İki köşeyle alan doldurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](alan-doldurma.md) · [sonraki](alan-doldurma-3.md)

## Çözüm

```javascript
var EN_COK = 4096;

function kose(c, n)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var iz = p.rayTraceBlock(32);

    if (iz.isMissed()) { p.send("§cBir bloğa bak."); return; }

    var b = iz.getBlock(), st = p.getStates();

    st.setNumber("alan_x" + n, b.x);
    st.setNumber("alan_y" + n, b.y);
    st.setNumber("alan_z" + n, b.z);
    p.send("§a" + n + ". köşe: §f" + b.x + " " + b.y + " " + b.z);
}

function kose1(c) { kose(c, 1); }
function kose2(c) { kose(c, 2); }

function alan(p)
{
    var st = p.getStates();

    if (!st.has("alan_x1") || !st.has("alan_x2")) return null;

    function en(ek, f) { return f(st.getNumber("alan_" + ek + "1"), st.getNumber("alan_" + ek + "2")); }

    var k = {
        x1: en("x", Math.min), y1: en("y", Math.min), z1: en("z", Math.min),
        x2: en("x", Math.max), y2: en("y", Math.max), z2: en("z", Math.max)
    };

    k.hacim = (k.x2 - k.x1 + 1) * (k.y2 - k.y1 + 1) * (k.z2 - k.z1 + 1);

    return k;
}
```
