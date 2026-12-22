# skull.js — skHandler() (satır 889)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function skHandler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("sk_bg")) return;

    var last = String(ctx.getLast()), key = String(ctx.getHotkey());
    var id = key.length > 0 ? key : last;
    var data = ctx.getData();

    if (id === "sk_tab0" || id === "sk_t0") render(c, p, 0);
    else if (id === "sk_tab1" || id === "sk_t1") render(c, p, 1);
    else if (id === "sk_tab2" || id === "sk_t2") render(c, p, 2);
    else if (id === "sk_on") { activate(c, p); render(c, p, 0); }
    else if (id === "sk_off") { deactivate(c, p); render(c, p, 0); }
    else if (id === "sk_salvo")
    {
        salvoFire(c, p);

        if (ctx.get("sk_dyn")) drawDyn(ctx.get("sk_dyn"), p, jget("sk.loop." + nm(p)));
    }
    else if (id === "sk_close") p.closeUI();
    else if (id === "sk_range") setCfg(p, "range", Math.round(data.getDouble("sk_range")));
    else if (id === "sk_dmg") setCfg(p, "dmg", Math.round(data.getDouble("sk_dmg") * 2) / 2);
    else if (id === "sk_quality") setCfg(p, "quality", Math.max(1, Math.min(3, Math.round(data.getDouble("sk_quality")))));
    else if (id === "sk_size") setCfg(p, "size", Math.round(data.getDouble("sk_size") * 10) / 10);
    else if (id === "sk_assist") setCfg(p, "assist", data.getBoolean("sk_assist") ? 1 : 0);
    else if (id === "sk_mobs") setCfg(p, "mobs", data.getBoolean("sk_mobs") ? 1 : 0);
    else if (id === "sk_players") setCfg(p, "players", data.getBoolean("sk_players") ? 1 : 0);
    else if (id === "sk_crouch") setCfg(p, "crouch", data.getBoolean("sk_crouch") ? 1 : 0);
    else if (id === "sk_fx") setCfg(p, "fx", data.getBoolean("sk_fx") ? 1 : 0);
    else if (id === "sk_glow") setCfg(p, "glow", data.getBoolean("sk_glow") ? 1 : 0);
}
```
