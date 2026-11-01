# Darklord.js — showBloodHive() (satır 890)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](showBloodHive-2.md)

```javascript
function showBloodHive(c, p)
{
    var selfPos = p.getPosition();
    var selfRole = roleByPlayer(p.getName());

    p.send(TAG + "\u00a74\u00a7lKan Kovan Baglantisi");

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var target = findPlayer(c, role.player);

        if (!target)
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a78: \u00a70tamamen sessiz");
            continue;
        }

        var hp = getHpSafe(target);
        var max = getMaxHpSafe(target);
        var pct = max > 0 ? Math.max(0, Math.min(100, Math.round(hp * 100 / max))) : 100;
        var state = "\u00a7aayakta";

        if (hp <= 0) state = "\u00a70sustu";
        else if (pct <= 25) state = "\u00a74agir yarali";
        else if (pct <= 55) state = "\u00a7ctehlikede";

        var dist = "";
        try
        {
            if (!equalsName(role.player, p.getName()) && sameDimensionSafe(p, target))
            {
                var tp = target.getPosition();
                var dx = tp.x - selfPos.x;
                var dy = tp.y - selfPos.y;
                var dz = tp.z - selfPos.z;
                dist = "\u00a78 / \u00a77" + Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz)) + " blok";
            }
        }
        catch (e1) {}

        var own = selfRole && selfRole.id === role.id ? "\u00a78 (sen)" : "";
        p.send("\u00a78- " + role.color + role.rp + own + "\u00a78: " + state + "\u00a78 / \u00a7f" + pct + "%\u00a78" + dist);
    }

    var mark = loadBloodMark(c);
    if (mark && mark.name)
    {
        p.send("\u00a78Muhur: \u00a74" + mark.name + "\u00a78 / atan: \u00a7f" + mark.byRp);
```
