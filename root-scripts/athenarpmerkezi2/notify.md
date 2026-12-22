# athenarpmerkezi2.js — notify() (satır 365)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- bildirimler
function notify(c, name, text, ref, color)
{
    var st = states(c);
    var key = "athena.n." + lower(name);
    var list = readJson(st, key, []);

    var nid = Math.floor(st.getNumber("athena.nid")) + 1;

    st.setNumber("athena.nid", nid);
    list.unshift({ d: nid, t: nowMs(), x: String(text), r: ref || 0, s: 0 });

    if (list.length > CFG.inboxKeep) list.length = CFG.inboxKeep;

    writeJson(st, key, list);

    var p = c.getServer().getPlayer(name);

    if (p)
    {
        say(p, color || "yellow", text);
        sound(p, "minecraft:entity.experience_orb.pickup", 1.4);
    }
}
```
