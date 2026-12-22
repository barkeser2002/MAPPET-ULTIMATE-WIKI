# zihingucu.js — mzHandler() (satır 1927)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](mzHandler-2.md)

```javascript
function mzHandler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("mz_bg")) return;

    var name = nm(p), last = String(ctx.getLast()), key = String(ctx.getHotkey());
    var id = key.length > 0 ? key : last, data = ctx.getData();
    var sel = String(mappet.get("mz.sel." + name) || "");

    function chosen()
    {
        var s = "";

        try { s = String(data.getString("mz_list")); } catch (e) {}

        return (s.length > 0 && s.charAt(0) !== "(") ? s : sel;
    }

    function chosenEntity()
    {
        var u = String(mappet.get("mz.selu." + name) || "");

        if (u.length > 0 && c.getServer().entityExists(u)) return c.getServer().getEntity(u);

        var s = chosen();

        return s.length > 0 ? c.getServer().getPlayer(s) : null;
    }

    if (id === "mz_tab0" || id === "mz_t0") render(c, p, 0);
    else if (id === "mz_tab1" || id === "mz_t1") render(c, p, 1);
    else if (id === "mz_tab2" || id === "mz_t2") render(c, p, 2);
    else if (id === "mz_tab3" || id === "mz_t3") render(c, p, 3);
    else if (id === "mz_close") p.closeUI();
    else if (id === "mz_radar")
    {
        var bx = 0, by = 0, btnId = 0;

        try
        {
            var l = data.getList("mz_radar");

            bx = l.getFloat(0) - RC; by = l.getFloat(1) - RC; btnId = Math.floor(l.getFloat(4));
        }
        catch (e1) { return; }

        if (btnId === 1) { setSelection(c, p, name, "", ""); }
        else
        {
            var dots = radarDots(c, p), best = null, bd = 10;
```
