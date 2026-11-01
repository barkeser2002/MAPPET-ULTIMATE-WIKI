# Darklord.js — sendTelepathy() (satır 567)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendTelepathy(c, sender, targetRole, text)
{
    var senderRole = roleByPlayer(sender.getName());
    if (!senderRole) return;

    if (targetRole && targetRole.id === GENERAL_TARGET_ID)
    {
        sendGeneralTelepathy(c, sender, senderRole, text);
        return;
    }

    var target = findPlayer(c, targetRole.player);
    if (!target)
    {
        sender.send(TAG + targetRole.color + targetRole.rp + " \u00a78su an bag disinda.");
        return;
    }

    var clean = trim(text);
    if (clean.length > TEXTBOX_LIMIT) clean = clean.substring(0, TEXTBOX_LIMIT);

    var toTarget = "\u00a74\u00a7l[Telepati] " + senderRole.color + senderRole.rp + " \u00a78>> \u00a7f" + clean;
    var toSender = "\u00a74\u00a7l[Telepati] \u00a78>> " + targetRole.color + targetRole.rp + "\u00a78: \u00a7f" + clean;

    try { target.send(toTarget); } catch (e1) {}
    try { sender.send(toSender); } catch (e2) {}

    var sp = sender.getPosition();
    var tp = target.getPosition();
    play(sender.getWorld(), "minecraft:block.enchantment_table.use", sp.x, sp.y + 1.0, sp.z, 0.65, 0.65);
    play(target.getWorld(), "minecraft:block.enchantment_table.use", tp.x, tp.y + 1.0, tp.z, 0.75, 0.72);
}
```
