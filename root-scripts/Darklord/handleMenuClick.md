# Darklord.js — handleMenuClick() (satır 317)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenuClick(c, p, point)
{
    if (inside(point, 330, 5, 18, 18) || inside(point, 120, 184, 120, 20))
    {
        p.closeUI();
        return;
    }

    if (inside(point, 30, 72, 300, 24))
    {
        p.getStates().setString(SELECTED_TARGET_KEY, GENERAL_TARGET_ID);
        openMessageMenu(c, p, generalTarget());
        return;
    }

    var self = roleByPlayer(p.getName());
    if (!self) return;

    var y = 106;
    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        if (role.id === self.id) continue;
        if (!findPlayer(c, role.player)) continue;

        if (inside(point, 30, y, 300, 24))
        {
            p.getStates().setString(SELECTED_TARGET_KEY, role.id);
            openMessageMenu(c, p, role);
            return;
        }

        y += 34;
    }
}
```
