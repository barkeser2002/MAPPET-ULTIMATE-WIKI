# knullarmy.js — ritualStep() (satır 508)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ritualStep-2.md)

```javascript
// ---------------------------------------------------------------------
//  RİTÜEL ADIMI
// ---------------------------------------------------------------------
function ritualStep(c, owner, a, me)
{
    var r = a.ritual;

    r.t++;

    var t = r.t;
    var R = Math.min(5.0, 0.6 + t * 0.11);
    var pts = 10 + QUALITY * 3;

    if (t === 1)
    {
        title(me, "KARANLIK ÇAĞRI", "Ordu uyanıyor...", "dark_red");
        asnd(c, "entity.elder_guardian.curse", r.x, r.y, r.z, 3.0, 0.4);
        c.executeCommand("playsound minecraft:entity.wither.ambient hostile @a " + r.x.toFixed(1) + " " + r.y.toFixed(1) + " " + r.z.toFixed(1) + " 3 0.5");

        var near = "@a[x=" + Math.floor(r.x) + ",y=" + Math.floor(r.y) + ",z=" + Math.floor(r.z) + ",r=30,name=!" + owner + "]";

        actionbar(me, near, '{"text":"Zemin kararıyor... bir şey yükseliyor.","color":"dark_red","italic":true}');
    }

    // dış halka (kızıl) ve iç halka (ters yönde, karanlık)
    for (var i = 0; i < pts; i++)
    {
        var a1 = t * 0.12 + i * 6.2832 / pts;
        var a2 = -t * 0.16 + i * 6.2832 / pts;

        acfx(c, r.x + Math.cos(a1) * R, r.y + 0.1, r.z + Math.sin(a1) * R, C_RED);
        acfx(c, r.x + Math.cos(a2) * R * 0.55, r.y + 0.1, r.z + Math.sin(a2) * R * 0.55, C_BLACK);
    }

    // rün çizgileri
    if (t % 3 === 0)
    {
        for (var k = 0; k < 6; k++)
        {
            var sa = t * 0.05 + k * 1.0472;

            for (var q = 1; q <= 4; q++)
            {
                acfx(c, r.x + Math.cos(sa) * R * q / 4, r.y + 0.12, r.z + Math.sin(sa) * R * q / 4, C_RED);
            }
        }
    }
```
