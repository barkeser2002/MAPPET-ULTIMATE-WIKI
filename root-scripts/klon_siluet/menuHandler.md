# klon_siluet.js — menuHandler() (satır 289)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](menuHandler-2.md)

```javascript
function menuHandler(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    if (!last) return;

    var st = p.getStates();
    ensureCfg(st);

    if (last === "close") { p.closeUI(); return; }

    // --- Morph secici: secilen morph NBT olarak UI data'sina duser ---
    if (last === "pick")
    {
        var tag = null;
        try { tag = ctx.getData().getCompound("pick"); } catch (e0) {}

        if (tag && !tag.isEmpty())
        {
            try { st.setString(ST_KILIK, tag.stringify()); } catch (e1) {}

            var kl = ctx.get("kilik");
            if (kl) kl.label(kilikLabel(st));
            push(ctx);
            click(p, 2.0);
            p.send("§d[Siluet] §7siluet kiligi guncellendi.");
        }
        return;
    }

    // --- Kendi kiligina don ---
    if (last === "sifirla")
    {
        try { st.setString(ST_KILIK, ""); } catch (e2) {}

        var mp = ctx.get("pick");
        if (mp) { var own = visualMorph(p); if (own) { try { mp.morph(own); } catch (e3) {} } }

        var kl2 = ctx.get("kilik");
        if (kl2) kl2.label(kilikLabel(st));
        push(ctx);
        click(p, 1.3);
        return;
    }

    // --- Ana toggle ---
    if (last === "toggle")
    {
        var on  = toggle(c, p);
        var btn = ctx.get("toggle");
        if (btn) { btn.label(toggleLabel(on)); btn.background(on ? 0x115522 : 0x3a1414); }
        push(ctx);
        return;
    }

    // --- Hazir ayar ---
    if (last.indexOf("pre_") === 0)
    {
        var pr = PRESETS[last.substring(4)];
        if (pr)
        {
```
