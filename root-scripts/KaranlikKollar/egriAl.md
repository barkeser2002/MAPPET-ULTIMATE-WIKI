# KaranlikKollar.js — egriAl() (satır 187)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Eğrinin t noktası: konum (x,y,z), teğet (tx,ty,tz) ve teğete dik iki eksen (a, b)
function egriAl(t, px, py, pz)
{
    var o = {};

    o.x = bez1(t, px[0], px[1], px[2], px[3]);
    o.y = bez1(t, py[0], py[1], py[2], py[3]);
    o.z = bez1(t, pz[0], pz[1], pz[2], pz[3]);

    var dx = bezd(t, px[0], px[1], px[2], px[3]);
    var dy = bezd(t, py[0], py[1], py[2], py[3]);
    var dz = bezd(t, pz[0], pz[1], pz[2], pz[3]);
    var dl = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dl < 0.0001) { dx = 0; dy = 0; dz = 1; dl = 1; }

    o.tx = dx / dl; o.ty = dy / dl; o.tz = dz / dl;

    // a = normalize(cross(T, yukarı)), b = cross(T, a)
    var ax = -o.tz, az = o.tx;
    var al = Math.sqrt(ax * ax + az * az);

    if (al < 0.001) { ax = 1; az = 0; al = 1; }

    o.ax = ax / al; o.ay = 0; o.az = az / al;
    o.bx = o.ty * o.az - o.tz * o.ay;
    o.by = o.tz * o.ax - o.tx * o.az;
    o.bz = o.tx * o.ay - o.ty * o.ax;

    return o;
}
```
