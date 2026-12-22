# skull.js — drawDyn() (satır 676)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// guc sekmesi: canli durum yazilari
function drawDyn(g, p, L)
{
    g.removeAll();

    var on = isOn(p);
    var running = !!(L && L.run);

    TX(g, on ? "\u25cf G\u00dc\u00c7: A\u00c7IK" : "\u25cf G\u00dc\u00c7: KAPALI", PW / 2, 100, on ? 0x55ff55 : 0xff5555, 0.5, 0);
    TX(g, on ? "Kafatas\u0131n \u0131\u015f\u0131n sa\u00e7\u0131yor" : "Be\u015f kafatas\u0131 arkandan y\u00fckselir", PW / 2, 114, 0x6c6c6c, 0.5, 0);

    var hits = L && L.hits ? L.hits : 0;

    TX(g, "Vurulan: ", PW / 2 - 4, 224, 0xffffff, 1, 0);
    TX(g, String(hits), PW / 2 - 2, 224, 0xffe14d);

    var names = L && L.names && L.names.length > 0 ? L.names.join(", ") : "(kimse vurulmad\u0131)";

    TX(g, names.length > 38 ? names.substring(0, 36) + ".." : names, PW / 2, 235, 0x6c6c6c, 0.5, 0);

    var cdLeft = 0;

    if (L && L.cd && p.getWorld()) cdLeft = Math.max(0, Math.ceil((L.cd - worldTime(p)) / 20));

    TX(g, "D\u00f6ng\u00fc: ", PW / 2 - 4, 246, 0xffffff, 1, 0);
    TX(g, running && on ? "\u00e7al\u0131\u015f\u0131yor" : "durdu", PW / 2 - 2, 246, running && on ? 0x55ff55 : 0xff5555);

    if (on) TX(g, cdLeft > 0 ? "Salvo: " + cdLeft + " sn" : "Salvo: haz\u0131r", PW / 2, 257, cdLeft > 0 ? 0xffb74d : 0x69f0ae, 0.5, 0);
}
```
