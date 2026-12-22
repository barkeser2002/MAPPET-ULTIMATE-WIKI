# zihingucu.js — blockedFeedback() (satır 406)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function blockedFeedback(c, reader, target, cost, kind, mirror)
{
    var tp = target.getPosition(), w = target.getWorld(), T = { dust: ptype("reddust") };

    if (cost > 0) focusAdd(target, -cost);

    for (var i = 0; i < 10; i++)
    {
        var a = i * Math.PI / 5;

        part(w, T.dust, tp.x + Math.cos(a) * 0.65, tp.y + 1.9, tp.z + Math.sin(a) * 0.65, mirror ? 1.0 : 0.95, mirror ? 0.9 : 0.4, mirror ? 0.3 : 1.0);
    }

    if (pcfg(target, "snd") > 0) snd(w, "minecraft:block.anvil.land", tp.x, tp.y, tp.z, 0.35, 1.9);

    if (pcfg(target, "alerts") > 0)
    {
        target.sendTitle("\u00a75Zihnine girilmeye \u00e7al\u0131\u015f\u0131ld\u0131");
        target.sendSubtitle("\u00a77" + revealName(reader, target, mirror) + " \u2022 " + (mirror ? "ayna geri yans\u0131tt\u0131" : "kalkan\u0131n tuttu"));
    }

    target.send(CHAT + "\u00a77" + revealName(reader, target, mirror) + " zihnine " + (kind === "mesaj" ? "mesaj g\u00f6ndermeye" : "girmeye") + " \u00e7al\u0131\u015ft\u0131. \u00a78(-" + Math.round(cost) + " odak)");

    reader.sendTitle("\u00a78Zihinsel bir duvar");
    reader.sendSubtitle(mirror ? "\u00a7eAyna seni geri yans\u0131tt\u0131!" : "\u00a77Geri itildin");

    if (pcfg(target, "backlash") > 0 || mirror)
    {
        var pot = mappet.getPotion("slowness");

        if (pot) reader.applyPotion(pot, mirror ? 80 : 50, 1, false);

        if (mirror)
        {
            var bl = mappet.getPotion("blindness");

            if (bl) reader.applyPotion(bl, 50, 0, false);
        }
    }

    staffNotify(c, "\u00a7d" + nm(reader) + " \u00a77\u2192 \u00a7d" + nm(target) + " \u00a77(" + kind + ", engellendi)");
}
```
