# athenaarena.js — rollDice() (satır 701)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](rollDice-2.md)

```javascript
// ---------------------------------------------------------------- RP zari
function rollDice(c, p, attr, dc, extra, note, radius)
{
    var st = S(c);
    var uid = String(p.getUniqueId());
    var f = fighterOf(st, uid, String(p.getName()));
    var mod = attrMod(f, attr);
    var roll = rnd(1, 20);
    var total = roll + mod + extra;
    var code = 0;

    if (dc > 0)
    {
        if (roll === 20) code = 3;
        else if (roll === 1) code = 4;
        else code = total >= dc ? 1 : 2;
    }

    var names = {1: "BA\u015eARILI", 2: "BA\u015eARISIZ", 3: "KR\u0130T\u0130K BA\u015eARI", 4: "KR\u0130T\u0130K BA\u015eARISIZLIK"};
    var cols = {1: "green", 2: "red", 3: "gold", 4: "dark_red"};
    var line = mappet.style("gold", "bold") + "[ZAR] " + mappet.style("reset") + mappet.style("white") + f.cn +
        mappet.style("gray") + " (" + f.lg + ") " + mappet.style("yellow") + ATTRN[attr] + mappet.style("gray") +
        ": zar " + mappet.style("white") + roll + mappet.style("gray") + (mod ? " +" + mod : "") + (extra ? (extra > 0 ? " +" : " ") + extra : "") +
        " = " + mappet.style("aqua", "bold") + total + (dc > 0 ? mappet.style("gray") + " (hedef " + dc + ")" : "") +
        (code ? " " + mappet.style(cols[code], "bold") + names[code] : "") +
        (note ? mappet.style("gray") + "  \u2014 " + clip(note, 50) : "");

    var sent = {};
    var pl = c.getServer().getPlayer(String(p.getName()));

    p.send(line);
    sent[String(p.getName())] = true;

    if (radius > 0)
    {
        var pos = p.getPosition();
        var ents = p.getWorld().getEntities(pos.x, pos.y, pos.z, Math.min(50, radius));
```
