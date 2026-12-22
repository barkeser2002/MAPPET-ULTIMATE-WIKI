# simbiyort.js — info() (satır 185)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function info(s)
{
    var b = bonds[s.getName()];

    if (!b) return "[7Bağ yok.";

    var t = "[5Konak: [f" + b.host + " [7| " + (b.mode === 1 ? "[4KONTROL" : "[5BAĞ");

    if (b.rage > 0) t += " [c[lÖFKE";
    if (b.cdWave > 0) t += " [7| Dalga " + secs(b.cdWave) + "s";
    if (b.cdRage > 0 && b.rage <= 0) t += " [7| Öfke " + secs(b.cdRage) + "s";

    return t;
}
```
