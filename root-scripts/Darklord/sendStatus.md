# Darklord.js — sendStatus() (satır 693)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendStatus(c, p)
{
    var state = loadState(c);
    p.send(TAG + "\u00a77DarkBlood goz kayitlari:");

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var eye = state.eyes[role.id];

        if (eye)
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a77: kayitli \u00a78/ atan: \u00a7f" + eye.assignedBy);
        }
        else
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a77: \u00a7cyok");
        }
    }
}
```
