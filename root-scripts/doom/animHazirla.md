# doom.js — animHazirla() (satır 1936)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function animHazirla()
{
    if (ANIM_PARCA !== null) return ANIM_PARCA;

    ANIM_PARCA = false;

    try
    {
        var s = String(DOOM_MORPH);
        var a = s.indexOf("CustomPose:{");
        var b = a < 0 ? -1 : s.indexOf("Poses:{", a);

        if (b < 0) return ANIM_PARCA;

        // Poses:{...} kapanisini parantez sayarak bul
        var bas = b + 6, derin = 0, son = -1;

        for (var i = bas; i < s.length; i++)
        {
            var ch = s.charAt(i);

            if (ch === "{") derin++;
            else if (ch === "}") { derin--; if (derin === 0) { son = i; break; } }
        }

        if (son < 0) return ANIM_PARCA;

        // Temel kemikler: ad -> ic metin (P, C ... aynen kalir)
        var ic = s.substring(bas + 1, son), kemik = {}, sira = [], j = 0;

        while (j < ic.length)
        {
            var k = ic.indexOf(":{", j);

            if (k < 0) break;

            var ad = ic.substring(j, k).replace(/^,/, "");
            var d = 0, e = -1;

            for (var m = k + 1; m < ic.length; m++)
            {
                if (ic.charAt(m) === "{") d++;
                else if (ic.charAt(m) === "}") { d--; if (d === 0) { e = m; break; } }
            }

            if (e < 0) break;

            kemik[ad] = ic.substring(k + 2, e);
            sira.push(ad);
            j = e + 1;
        }

        var on = s.substring(0, b), arka = s.substring(son + 1);
        var anim = /,?Animation:\{[^}]*\}/;

        if (!anim.test(on) && !anim.test(arka)) return ANIM_PARCA;

        ANIM_PARCA = { on: on, arka: arka, kemik: kemik, sira: sira, anim: anim };
    }
    catch (err) { hataYaz("animHazirla", err); ANIM_PARCA = false; }

    return ANIM_PARCA;
}
```
