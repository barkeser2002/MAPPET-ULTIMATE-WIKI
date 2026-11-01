# Darklord.js — saveEyeCommand() (satır 416)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveEyeCommand(c, p, role)
{
    if (!isMemberPlayer(p.getName()))
    {
        p.send(TAG + "\u00a7cBu gozleri sadece DarkBlood kardesleri kullanabilir.");
        return;
    }

    if (!canAssignRole(p, role))
    {
        p.send(TAG + "\u00a7cBu goz " + role.color + role.rp + "\u00a7c icin. Atamayi sadece o kisi veya " + ADMIN + " yapabilir.");
        return;
    }

    var item = getHeldItem(c, p);
    var text = itemText(item);
    var fingerprint = itemFingerprintFromText(text);

    if (fingerprint.length === 0 || isAirItemText(text))
    {
        p.send(TAG + "\u00a7eElinde atanacak goz itemi yok.");
        return;
    }

    var state = loadState(c);
    state.eyes[role.id] = {
        role: role.id,
        rp: role.rp,
        owner: role.player,
        fingerprint: fingerprint,
        preview: shortText(text, 130),
        assignedBy: p.getName(),
        assignedAt: nowMs()
    };

    saveState(c, state);
    p.send(TAG + role.color + role.rp + " \u00a77gozu kaydedildi. \u00a78(" + fingerprint.length + " imza)");

    if (isAdmin(p) && !equalsName(p.getName(), role.player))
    {
        p.send(TAG + "\u00a78Admin atamasi: \u00a77Sahip \u00a7f" + role.player);
    }
}
```
