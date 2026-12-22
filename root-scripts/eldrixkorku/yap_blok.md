# eldrixkorku.js — yap_blok() (satır 1386)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yap_blok-2.md)

```javascript
function yap_blok(c, h, p)
{
    var ad = String(h.getName());
    var tanim = blokTanim(p.blok, p.ozel);
    var morf = blokMorf(tanim[0], tanim[1]);

    if (morf === null) return S + "cBlok morph'u oluşturulamadı: " + tanim[0];

    var sekil = Math.round(say(p.sekil, SK_DUVAR));
    var yon = Math.round(say(p.yon, Y_ON));
    var mesafe = Math.round(say(p.mesafe, 3));
    var gen = sinirla(Math.round(say(p.genislik, 5)), 1, 15);
    var yuk = sinirla(Math.round(say(p.yukseklik, 3)), 1, 10);
    var sureTick = Math.max(2, Math.round(say(p.sure, 20) * 20));
    var pos = h.getPosition();
    var f = kardinal(Number(h.getYaw()));
    var r = [-f[1], f[0]];
    var dir = f;

    if (yon === Y_ARKA) dir = [-f[0], -f[1]];
    else if (yon === Y_SOL) dir = [-r[0], -r[1]];
    else if (yon === Y_SAG) dir = r;
    else if (yon === Y_RAST) dir = rastgeleSec([f, [-f[0], -f[1]], r, [-r[0], -r[1]]]);

    var bx = Math.floor(Number(pos.x)) + dir[0] * mesafe;
    var by = Math.floor(Number(pos.y));
    var bz = Math.floor(Number(pos.z)) + dir[1] * mesafe;

    if (yon === Y_UST) { bx = Math.floor(Number(pos.x)); bz = Math.floor(Number(pos.z)); by += mesafe; }
    else if (yon === Y_ALT) { bx = Math.floor(Number(pos.x)); bz = Math.floor(Number(pos.z)); by -= mesafe; }
    else if (yon === Y_BAKIS)
    {
        var look = h.getLook();

        bx = Math.floor(Number(pos.x) + Number(look.x) * mesafe);
        by = Math.floor(Number(pos.y) + Number(h.getEyeHeight()) + Number(look.y) * mesafe);
        bz = Math.floor(Number(pos.z) + Number(look.z) * mesafe);
    }
```
