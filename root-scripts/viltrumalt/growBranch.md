# viltrumalt.js — growBranch() (satır 153)

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](growBranch-2.md)

```javascript
/**
 * Bir "dalı" rastgele yürüyüşle büyütür; yürürken yön sürekli hafifçe
 * sapar (bu yüzden düz bir tünel değil, kıvrımlı/organik bir iz oluşur),
 * zaman zaman kendi alt-dalını fırlatır (en fazla 2 seviye derinlikte)
 * ve kalınlığı ilerledikçe incelir.
 */
function growBranch(carve, x, y, z, dir, steps, radius, depthLevel) {
    if (steps <= 0 || radius < 0.5 || depthLevel > 2) return;

    for (var s = 0; s < steps; s++) {
        // Yönü rastgele saptır (düzensizlik / organiklik için)
        dir.x += (Math.random() - 0.5) * 0.6;
        dir.y += (Math.random() - 0.5) * 0.3 - 0.05; // hafif aşağı eğilim
        dir.z += (Math.random() - 0.5) * 0.6;

        var len = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z) || 1;
        dir.x /= len; dir.y /= len; dir.z /= len;

        x += dir.x * 1.1;
        y += dir.y * 1.1;
        z += dir.z * 1.1;

        var r = Math.max(0.6, radius * (1 - s / steps));
        var bx = Math.round(x), by = Math.round(y), bz = Math.round(z);
        var ri = Math.ceil(r);

        for (var ox = -ri; ox <= ri; ox++) {
            for (var oy = -ri; oy <= ri; oy++) {
                for (var oz = -ri; oz <= ri; oz++) {
                    var d = Math.sqrt(ox * ox + oy * oy + oz * oz);
                    // %18 ihtimalle blok atla -> pürüzlü/düzensiz kenar
                    if (d <= r && Math.random() < 0.82) {
                        carve(bx + ox, by + oy, bz + oz);
                    }
                }
            }
        }
```
