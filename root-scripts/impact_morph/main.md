# impact_morph.js — main() (satır 45)

[← impact_morph.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();
    if (s === null) return;

    var pos = s.getPosition();

    var m = getMorph();
    if (m === null) {
        if (DEBUG) s.send("§c[test] morph PARSE EDILEMEDI (mode=" + MORPH_MODE + ") -> sequencer NBT bozuk");
        return;
    }

    if (DEBUG) s.send("§e[test] displayMorph mode=" + MORPH_MODE + " -> " + Math.floor(pos.x) + " " + (Math.floor(pos.y) + Y_OFFSET) + " " + Math.floor(pos.z) + " (" + EXPIRE + " tick)");

    // Çarpma noktasında morph'u göster (geçici, blok bırakmaz)
    c.getWorld().displayMorph(
        m,
        EXPIRE,
        pos.x, pos.y + Y_OFFSET, pos.z,
        YAW, 0,
        RANGE, null
    );
}
```
