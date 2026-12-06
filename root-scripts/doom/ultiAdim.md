# doom.js — ultiAdim() (satır 3276)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ultiAdim-2.md)

```javascript
function ultiAdim(c, p, r, w)
{
    var U = r.ulti;

    if (!U) return;

    var gecen = r.t - U.t0;
    var canli = false;

    try { canli = Number(U.e.getHp()) > 0; } catch (err) { canli = false; }

    if (!canli)
    {
        ultiBitir(r);

        return;
    }

    var k = U.k;
    var m = nokta(k.x, k.y + U.boy * 0.5, k.z);

    // Hedef zincirlerle yerinde tutulur
    try
    {
        U.e.setPosition(k.x, k.y, k.z);
        U.e.setMotion(0, 0, 0);
    }
    catch (e1) {}

    if (gecen < 85)
    {
        // 1) Dort buyu cemberinden zincirler uzanir
        if (gecen % 3 === 0)
        {
            var acik = Math.min(1, gecen / 20);

            for (var i = 0; i < 4; i++)
            {
                var a = i * 1.5708 + 0.7854;
                var c0 = nokta(k.x + Math.cos(a) * 4, k.y + 3.2, k.z + Math.sin(a) * 4);
                var nu = mesafe(c0, m);
                var n = { x: (m.x - c0.x) / nu, y: (m.y - c0.y) / nu, z: (m.z - c0.z) / nu };
                var s = sagVek(n);

                if (gecen % 6 === 0) buyuCemberi(w, c0, s, ustVek(n, s), 1.0, gecen * 0.05, 0.6);

                zincir(w, c0, nokta(ara(c0.x, m.x, acik), ara(c0.y, m.y, acik), ara(c0.z, m.z, acik)));
            }
        }

        // 2) Yerde buyuyen hukum cemberi ve cokuk karanlik
        if (gecen >= 40 && gecen % 4 === 0)
        {
            var yr = CFG.ultiAlan * Math.min(1, (gecen - 40) / 40);
            var yerde = nokta(k.x, k.y + 0.15, k.z);

            cember(w, RENK.yesil, yerde, YATAY_U, YATAY_V, yr, Math.round(10 + yr * 5), gecen * 0.03);
            yildiz(w, RENK.acik, yerde, YATAY_U, YATAY_V, yr, 6, 2, -gecen * 0.03, Math.max(2, Math.round(yr * 1.5)));
            par(w, "largesmoke", m.x, m.y + 1, m.z, 6, yr * 0.4, 1.2, yr * 0.4, 0.01);
```
