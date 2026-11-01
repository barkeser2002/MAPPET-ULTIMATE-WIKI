# EPaints.js — EPaint() (satır 88)

[← EPaints.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](EPaint.md)

```javascript
        // Canvas çizim alanı
        if (x >= 0 && y >= 0 && x <= CW && y <= CH)
        {
            var canvas = ui.get("canvas");
            var mod = states.getString("mod");
            var renk = parseInt(states.getString("renk"));
            var bs = brushSize(states.getString("size"));
            var color = (mod === "silgi") ? BG : renk;
            var size = (mod === "silgi") ? bs + 6 : bs;

            var lx = states.getNumber("lastX");
            var ly = states.getNumber("lastY");

            if (lx >= 0 && ly >= 0) {
                var dx = x - lx;
                var dy = y - ly;
                var dist = Math.sqrt(dx*dx + dy*dy);
                var steps = Math.max(1, Math.ceil(dist / 2.5));

                for (var i = 0; i <= steps; i++) {
                    var t = i / steps;
                    var px = Math.floor(lx + dx * t);
                    var py = Math.floor(ly + dy * t);
                    canvas.rect(px - Math.floor(size/2), py - Math.floor(size/2), size, size, color);
                }
            } else {
                canvas.rect(x - Math.floor(size/2), y - Math.floor(size/2), size, size, color);
            }

            states.setNumber("lastX", x);
            states.setNumber("lastY", y);
        }
    }
}
```
