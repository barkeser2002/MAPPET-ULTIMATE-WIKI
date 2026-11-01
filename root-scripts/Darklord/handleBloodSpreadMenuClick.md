# Darklord.js — handleBloodSpreadMenuClick() (satır 1002)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleBloodSpreadMenuClick(c, p, ctx, point, data)
{
    if (inside(point, 400, 5, 18, 18) || inside(point, 286, 190, 122, 28))
    {
        p.closeUI();
        return;
    }

    saveBloodSpreadMenuData(p, data);

    if (inside(point, 254, 104, 72, 24))
    {
        p.getStates().setString(BLOOD_SPREAD_MODE_KEY, "temporary");
        openBloodSpreadMenu(c, p);
        return;
    }

    if (inside(point, 336, 104, 72, 24))
    {
        p.getStates().setString(BLOOD_SPREAD_MODE_KEY, "permanent");
        openBloodSpreadMenu(c, p);
        return;
    }

    if (inside(point, 154, 190, 122, 28))
    {
        stopBloodSpread(p, true);
        p.closeUI();
        return;
    }

    if (!inside(point, 22, 190, 122, 28)) return;

    var cfg = readBloodSpreadConfig(p, data);
    if (!cfg.ok)
    {
        p.send(TAG + "\u00a7c" + cfg.error);
        return;
    }

    p.closeUI();
    startBloodSpread(c, p, cfg);
}
```
