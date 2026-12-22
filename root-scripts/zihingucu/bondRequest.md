# zihingucu.js — bondRequest() (satır 542)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bondRequest(c, p, tname)
{
    var t = c.getServer().getPlayer(tname);

    if (!t || t.isSame(p)) { p.send(CHAT + "\u00a7cBa\u011f kurulacak oyuncu bulunamad\u0131."); return false; }
    if (bondName(p).length > 0) { p.send(CHAT + "\u00a7cZaten bir zihin ba\u011f\u0131n var (\u00a7d" + bondName(p) + "\u00a7c). \u00d6nce kopar."); return false; }
    if (bondName(t).length > 0) { p.send(CHAT + "\u00a7c" + nm(t) + " zaten ba\u011fl\u0131."); return false; }

    jset("mz.breq." + nm(t), { from: nm(p), t: worldTime(p) });

    t.sendTitle("\u00a76Zihin ba\u011f\u0131 iste\u011fi");
    t.sendSubtitle("\u00a77" + nm(p) + " zihnini ba\u011flamak istiyor");
    t.send(CHAT + "\u00a76" + nm(p) + " \u00a7fseninle zihinsel ba\u011f kurmak istiyor. \u00a77Panel \u2192 SESS\u0130Z sekmesinden kabul et.");
    p.send(CHAT + "\u00a77Ba\u011f iste\u011fi g\u00f6nderildi \u2192 \u00a76" + nm(t));

    return true;
}
```
