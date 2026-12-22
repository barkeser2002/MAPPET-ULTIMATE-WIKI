# SyntaxCollapse.js — main() (satır 95)

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = izin(c);

    if (!p) { return; }

    var d = p.getStates();

    if (d.getNumber("sc_aktif") === 1)
    {
        p.send("Syntax Collapse zaten calisiyor.");
        return;
    }

    d.setNumber("sc_aktif", 1);

    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    var hedef = "@e[x=" + Math.floor(cx) + ",y=" + Math.floor(cy) + ",z=" + Math.floor(cz) + ",r=" + YARICAP + ",name=!" + SELF + "]";
    var kayit = [];
    var n = 0;

    p.send("Syntax Collapse: kodlar cokuyor...");
    ses(w, "entity.wither.spawn", cx, cy, cz, 6, 0.5);

    function dongu(ctx)
    {
        n++;

        for (var i = 0; i < 18; i++)
        {
            var a = Math.random() * Math.PI * 2, r = Math.random() * YARICAP;
            var x = cx + Math.cos(a) * r, y = cy + Math.random() * 8 - 2, z = cz + Math.sin(a) * r;
            var t = Math.floor(Math.random() * 4);

            if (t === 0) { parc(w, "portal", x, y, z, 6, 0.3, 0.3, 0.3, 0.5); }
            else if (t === 1) { parc(w, "endRod", x, y, z, 2, 0.2, 0.2, 0.2, 0.05); }
            else if (t === 2) { parc(w, "reddust", x, y, z, 4, 0.2, 0.2, 0.2, 0); }
            else { parc(w, "enchantmenttable", x, y, z, 6, 0.4, 0.4, 0.4, 0.3); }
        }

        if (n % 20 === 1)
        {
            komut(p, "effect " + hedef + " minecraft:wither 4 2 true");
            komut(p, "effect " + hedef + " minecraft:nausea 5 0 true");
            komut(p, "effect " + hedef + " minecraft:weakness 4 3 true");
            ses(w, "entity.generic.explode", cx, cy, cz, 3, 1.4);
        }

        if (n % 10 === 0)
        {
            kaos(w, p, cx, cy, cz, 6, 1.1);
```
