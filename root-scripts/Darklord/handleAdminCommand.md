# Darklord.js — handleAdminCommand() (satır 392)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleAdminCommand(c, p, key)
{
    if (key !== "darkblood_status" && key !== "darkblood_reset" && key !== "darkblood_clear") return false;

    safeCancel(c);

    if (!isAdmin(p))
    {
        p.send(TAG + "\u00a7cBu komut sadece " + ADMIN + " icin.");
        return true;
    }

    if (key === "darkblood_status")
    {
        sendStatus(c, p);
        return true;
    }

    var state = defaultState();
    saveState(c, state);
    p.send(TAG + "\u00a7cTum DarkBlood goz kayitlari temizlendi.");
    return true;
}
```
