# amasyalienerjiisini.js — radar() (satır 1195)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](radar-2.md)

```javascript
// ---- radar: oyuncu merkezde, \u00f6n yukar\u0131; i\u015faretler noktalar
function radar(S, cx, cy, R, p, st, mk, ayar, tt)
{
    var kalkan = kalkanDurumu(st) === 1;
    var rot = p.getRotations();
    var yaw = Number(rot.y) * Math.PI / 180;
    var pos = p.getPosition();
    var ol = ayar.rng;
    var olcek = R / ol;
    var i;

    S.circle(cx, cy, R + 3, TH.border, 0xff);
    S.circle(cx, cy, R + 1, 0x03101a, 0xff);

    // arkaplan \u0131zgara + halkalar
    for (i = 1; i <= 4; i++) S.ring(cx, cy, Math.round(R * i / 4), TH.cyan, i === 4 ? 0x90 : 0x38, i === 4 ? 2 : 4);

    S.rect(cx - R, cy, R * 2, 1, TH.cyan, 0x30);
    S.rect(cx, cy - R, 1, R * 2, TH.cyan, 0x30);

    // \u00f6n koni (g\u00f6r\u00fc\u015f a\u00e7\u0131s\u0131)
    for (i = 0; i < 40; i++)
    {
        var f = i / 40;

        S.rect(cx - Math.round(R * f * 0.55), cy - Math.round(R * f), 1, 1, TH.cyan, 0x55);
        S.rect(cx + Math.round(R * f * 0.55), cy - Math.round(R * f), 1, 1, TH.cyan, 0x55);
    }

    S.grad(cx - 18, cy - R + 2, 36, 20, TH.cyan, 0x03101a, 0x28);

    // mesafe etiketleri
    S.text(Math.round(ol / 2) + "m", cx + 3, cy - Math.round(R / 2) - 4, TH.faint, 0);
    S.text(ol + "m", cx + 3, cy - R + 4, TH.faint, 0);
    S.text("\u00d6N", cx, cy - R - 12, TH.dim, 0.5);

    // i\u015faretler
    for (i = 0; i < mk.length; i++)
    {
        var dx = mk[i].x - pos.x, dz = mk[i].z - pos.z;
        var fwd = -Math.sin(yaw) * dx + Math.cos(yaw) * dz;
        var rgt = -Math.cos(yaw) * dx - Math.sin(yaw) * dz;
        var px = Math.round(rgt * olcek), py = Math.round(-fwd * olcek);
        var d = Math.sqrt(px * px + py * py);
```
