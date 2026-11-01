# Darklord.js — traceBloodMark() (satır 1841)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function traceBloodMark(c, p)
{
    var mark = loadBloodMark(c);
    if (!mark || !mark.name)
    {
        p.send(TAG + "\u00a78Aktif kan muhru yok.");
        return;
    }

    var target = findMarkedEntity(c, mark);
    if (target)
    {
        var pos = target.getPosition();
        mark.x = pos.x; mark.y = pos.y; mark.z = pos.z; mark.dim = getDimensionSafe(target);
        saveBloodMark(c, mark);
        spawnMarkTrace(target.getWorld(), pos.x, pos.y + 1.0, pos.z);
    }

    var pp = p.getPosition();
    var dx = Number(mark.x) - pp.x;
    var dy = Number(mark.y) - pp.y;
    var dz = Number(mark.z) - pp.z;
    var dist = Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz));
    var sameDim = Number(mark.dim) === getDimensionSafe(p);
    var dimText = sameDim ? "\u00a7aAyni boyut" : "\u00a78Farkli boyut";
    var liveText = target ? "\u00a7cCanli iz" : "\u00a78Son iz";
    var dir = sameDim ? bloodDirectionTo(p, mark) : { arrow: "\u2756", text: "boyut disi" };
    var heightText = bloodHeightText(dy);

    p.send("\u00a78\u00a7m--------------------\u00a74\u00a7l KAN MUHRU \u00a78\u00a7m--------------------");
    p.send("\u00a78> \u00a77Hedef: \u00a7f" + mark.name + " \u00a78| " + liveText + " \u00a78| " + dimText);
    p.send("\u00a78> \u00a77Yon: \u00a7c" + dir.arrow + " \u00a7f" + dir.text + " \u00a78| \u00a77Mesafe: \u00a7c" + dist + " blok \u00a78| \u00a77Yukseklik: " + heightText);
    p.send("\u00a78\u00a7m------------------------------------------------");
}
```
