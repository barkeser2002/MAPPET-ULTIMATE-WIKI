# lokipaket.js — kare() (satır 962)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kare-2.md)

```javascript
function kare(c, p, d)
{
    var dt = ADIM_TICK;
    var pos = p.getPosition();
    var yaw = Number(p.getYaw());

    // --- hiz olcumu (konum farki) ---
    var vx = Number(pos.x) - d.px, vyy = Number(pos.y) - d.py, vz = Number(pos.z) - d.pz;
    var hiz = Math.sqrt(vx * vx + vz * vz) / dt;
    var dik = vyy / dt;
    var dyaw = yaw - d.yaw;
    var yr = yaw * Math.PI / 180;
    var yan = (vx * (-Math.cos(yr)) + vz * (-Math.sin(yr))) / dt;   // bakis yonune gore saga (+) / sola (-) hiz

    while (dyaw > 180) dyaw -= 360;
    while (dyaw < -180) dyaw += 360;

    dyaw /= dt;

    if (d.ilk || Math.abs(vx) > 8 || Math.abs(vz) > 8 || Math.abs(vyy) > 8)
    {
        hiz = 0;
        dik = 0;
        dyaw = 0;
        yan = 0;
        d.ilk = false;
    }

    d.px = Number(pos.x);
    d.py = Number(pos.y);
    d.pz = Number(pos.z);
    d.yaw = yaw;
    d.vs = d.vs * 0.5 + hiz * 0.5;
    d.vy = d.vy * 0.5 + dik * 0.5;
    d.dyaw = d.dyaw * 0.6 + dyaw * 0.4;
    d.vlat = d.vlat * 0.5 + yan * 0.5;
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
        d.dyaw = (te[0] === "ucus" || te[0] === "yavasucus") ? 6 * sn(d.t * 0.05) : 0;
        d.vlat = (te[0] === "ucus" || te[0] === "yavasucus") ? 0.05 * sn(d.t * 0.05) : 0;
        d.testT += dt;

        var tu = 1 - sinirla(d.testT / TEST_SURE, 0, 1);

        d.inisKalan = (te[0] === "inis") ? INIS_TICK * tu : 0;
        d.selamKalan = (te[0] === "selam") ? SELAM_TICK * tu : 0;
```
