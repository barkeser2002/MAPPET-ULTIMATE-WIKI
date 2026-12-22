# evren.js — doAction() (satır 1666)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAction(c, p, nav, act)
{
    var name = String(p.getName());
    var f = facOf(c, name), r = res(false, "Bilinmeyen eylem."), map;

    if (f) accrue(c, f);

    switch (act.k)
    {
        case "claim": r = claimProvince(c, f, nav.sel); break;
        case "recruit": r = recruitTroops(c, f, nav.sel); break;
        case "fort": r = fortify(c, f, nav.sel); break;
        case "attack": r = startBattle(c, f, nav.sel, nav.fr); break;

        case "war":
            map = mapState(c);
            r = map[nav.sel] ? setWar(c, f.id, map[nav.sel].o, name) : res(false, "Hedef yok.");
            break;

        case "adm_troops":
            map = mapState(c);

            if (map[nav.sel]) { map[nav.sel].tr = Math.min(CFG.MAX_TROOPS, map[nav.sel].tr + 50); mapPut(c, map); r = res(true, "+50 asker (y\u00f6netim)."); }

            break;

        case "adm_free":
            map = mapState(c);

            if (map[nav.sel]) { delete map[nav.sel]; mapPut(c, map); hist(c, "y\u00f6netim", MD().tiles[nav.sel].n + " sahipsiz b\u0131rak\u0131ld\u0131 (" + name + ")."); r = res(true, "B\u00f6lge sahipsiz yap\u0131ld\u0131."); }

            break;
    }

    return r;
}
```
