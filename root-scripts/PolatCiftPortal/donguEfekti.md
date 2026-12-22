# PolatCiftPortal.js — donguEfekti() (satır 372)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// DÖNGÜ EFEKTİ (kare() her çağrıldığında): bağ halkaları, yörünge küreleri, enerji hattı, portal çerçevesi
function donguEfekti(world, q, S, adim)
{
    if (!PARTIKUL) return;

    var pos = q.getPosition();
    var altY = S.y0 + ALT_Y;
    var ustY = S.y0 + KAFA_UZUNLUK + UST_Y;
    var yuk = ustY - altY;
    var k;

    // 1) Oyuncuyu saran iki "bağ halkası" (ayak ve göğüs), zıt yönlerde döner
    halka(world, null, MOR, pos.x, pos.y + 0.15, pos.z, 0.95, 8, adim * 0.5, false, 0);
    halka(world, null, CYAN, pos.x, pos.y + 1.1, pos.z, 0.95, 8, -adim * 0.5, false, 0);

    // 2) Etrafında yörüngede dönen 3 ışık küresi
    for (k = 0; k < 3; k++)
    {
        var a = adim * 0.45 + k * 2.0944;
        var yy = pos.y + 0.9 + Math.sin(adim * 0.3 + k * 2.1) * 0.8;
        var px = pos.x + Math.cos(a) * 1.5;
        var pz = pos.z + Math.sin(a) * 1.5;

        par(world, "endRod", px, yy, pz, 1, 0, 0, 0, 0);
        toz(world, PEMBE, px, yy, pz);
    }

    // 3) İki portal arasında akan enerji hattı (tek paket)
    par(world, "portal", S.x, altY + yuk * 0.5, S.z, 14, 0.5, yuk * 0.28, 0.5, 0.6);

    // 4) Portal çerçeveleri (iki karede bir)
    if (RIM_PARTIKUL && adim % 2 === 0)
    {
        halka(world, null, MOR, S.x, ustY, S.z, RIM_YARICAP, 14, adim * 0.12, false, 0);
        halka(world, null, CYAN, S.x, altY, S.z, RIM_YARICAP, 14, -adim * 0.12, false, 0);
    }
}
```
