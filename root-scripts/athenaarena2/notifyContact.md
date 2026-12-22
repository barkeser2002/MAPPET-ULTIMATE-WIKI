# athenaarena2.js — notifyContact() (satır 1042)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function notifyContact(c, p, st)
{
    var name = nm(p);
    var item = ITEMS[st.item];
    var now = new Date().getTime();
    var last = Number(mappet.get("as.cd." + name) || 0);

    if (now - last < NOTIFY_COOLDOWN)
    {
        setToast(c, p, st, "L\u00fctfen " + Math.ceil((NOTIFY_COOLDOWN - (now - last)) / 1000) + " saniye bekle", 0xff8a80);
        sfx(p, "minecraft:entity.villager.no", 0.6, 1.0);

        return;
    }

    mappet.set("as.cd." + name, now);

    var target = c.getServer().getPlayer(CONTACT);

    if (target)
    {
        target.send("\u00a76[Athena Store] \u00a7e" + name + " \u00a77\u2192 \u00a7f" + item.name.join(" ") + " \u00a77i\u00e7in fiyat almak istiyor.");
        setToast(c, p, st, CONTACT + "'a bildirildi!", 0x69f0ae);
        sfx(p, "minecraft:entity.player.levelup", 0.7, 1.4);
    }
    else
    {
        setToast(c, p, st, CONTACT + " \u015fu an \u00e7evrimd\u0131\u015f\u0131, daha sonra tekrar dene", 0xffb74d);
        sfx(p, "minecraft:block.note.bass", 0.8, 0.8);
    }

    p.send("\u00a76[Athena Store] \u00a7f" + NOTE[0] + " " + NOTE[1] + " " + NOTE[2] + "\u00a7f.");
}
```
