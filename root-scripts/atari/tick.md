# atari.js — tick() (satır 757)

[← atari.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tick-2.md)

```javascript
function tick(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nm = c.getValue("brName");

        if (nm) p = c.getServer().getPlayer(nm);
    }

    if (!p) return;

    var name = String(p.getName());
    var s = load(name);

    if (!s) return;

    var ctx = p.getUIContext();
    var dyn = ctx ? ctx.get("dyn") : null;

    // ekran kapandiysa oyunu duraklat ve donguyu durdur
    if (!ctx || ctx.isClosed() || !dyn)
    {
        if (s.ph === "play" || s.ph === "ready")
        {
            s.pp = s.ph;
            s.ph = "pause";
        }

        commitHi(p, s);
        save(name, s);

        return;
    }

    if (s.ph !== "ready" && s.ph !== "play") return;

    try
    {
        var ev = {};

        mappet.set("br.beat." + name, p.getWorld().getTotalTime());
        advance(s, ev);

        // sesler
        if (ev.paddle) sfx(p, "minecraft:block.note.hat", 0.8, 1.0);

        if (ev.brick !== undefined) sfx(p, "minecraft:block.note.pling", 0.7, 0.7 + (ROWS - 1 - ev.brick) * 0.25);
        else if (ev.armor) sfx(p, "minecraft:block.anvil.hit", 0.35, 1.8);
        else if (ev.wall) sfx(p, "minecraft:block.note.basedrum", 0.5, 1.6);

        if (ev.power) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 1.2);

        var ovl = false;

        // can kaybi
        if (ev.lost)
        {
            s.li--;
            s.cb = 0;
            s.pv = 0;
            s.sp = baseSpeed(s.lv);
            s.we = 0;
            s.se = 0;
            s.pu = [];
            s.fl = 8;
            ev.hud = true;
            ovl = true;
```
