# lokianimasyon.js — kare() (satır 1279)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kare-2.md)

```javascript
function kare(c, p, d)
{
    var dt = ADIM_TICK;
    var pos = p.getPosition();
    var yaw = Number(p.getYaw());

    // --- h\u0131z \u00f6l\u00e7\u00fcm\u00fc (konum fark\u0131) ---
    var vx = Number(pos.x) - d.px, vyy = Number(pos.y) - d.py, vz = Number(pos.z) - d.pz;
    var hiz = Math.sqrt(vx * vx + vz * vz) / dt;
    var dik = vyy / dt;
    var dyaw = yaw - d.yaw;

    while (dyaw > 180) dyaw -= 360;
    while (dyaw < -180) dyaw += 360;

    dyaw /= dt;

    if (d.ilk || Math.abs(vx) > 8 || Math.abs(vz) > 8 || Math.abs(vyy) > 8)
    {
        hiz = 0;
        dik = 0;
        dyaw = 0;
        d.ilk = false;
    }

    d.px = Number(pos.x);
    d.py = Number(pos.y);
    d.pz = Number(pos.z);
    d.yaw = yaw;
    d.vs = d.vs * 0.5 + hiz * 0.5;
    d.vy = d.vy * 0.5 + dik * 0.5;
    d.dyaw = d.dyaw * 0.6 + dyaw * 0.4;
    d.t += dt;
    d.sayac++;

    // --- girdi ---
    var g;

    if (d.test)
    {
        var te = TEST_LISTESI[d.testIdx];

        g = { ucuyor: false, yerde: true, egil: false, kos: false, su: false };
        d.vs = te[1];
        d.vy = te[2];
        d.dyaw = (te[0] === "ucus" || te[0] === "hizli") ? 6 * sn(d.t * 0.05) : 0;

        if (d.testT === 0 && te[0] === "slam") slamBaslat(c, p, d);

        d.testT += dt;

        if (te[0] === "kalkis") d.ucusSure = sinirla(d.testT / TEST_SURE, 0, 1) * KALKIS_TICK;
        else d.ucusSure = KALKIS_TICK + 1;

        d.inisKalan = (te[0] === "inis") ? INIS_TICK * (1 - sinirla(d.testT / TEST_SURE, 0, 1)) : 0;

        if (te[0] !== "slam") d.slamKalan = 0;
        else d.slamKalan = Math.max(0, SLAM_TICK - d.testT);
```
