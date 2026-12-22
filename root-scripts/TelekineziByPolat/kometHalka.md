# TelekineziByPolat.js — kometHalka() (satır 89)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yorunge: halka uzerinde donen "komet" (parlak bas + sonuk kuyruk)
//  r: yaricap, egim: halkanin yatiklik acisi, faz: donus acisi, donus: halkanin kendi ekseninde donusu
function kometHalka(w, cx, cy, cz, r, kometSayisi, kuyruk, egim, faz, donus, yon)
{
    var se = Math.sin(egim), ce = Math.cos(egim);
    var cd = Math.cos(donus), sd = Math.sin(donus);

    for (var k = 0; k < kometSayisi; k++)
    {
        var baz = faz + k * 6.2831853 / kometSayisi;

        for (var j = 0; j <= kuyruk; j++)
        {
            var a = baz - yon * j * 0.28;
            var lx = r * Math.cos(a);
            var ly = r * Math.sin(a) * se;
            var lz = r * Math.sin(a) * ce;
            var x = lx * cd - lz * sd;
            var z = lx * sd + lz * cd;

            toz(w, j === 0 ? PARLAK : (j === 1 ? PEMBE : (j < 3 ? KIRMIZI : KOYU_KIRMIZI)), cx + x, cy + ly, cz + z);
        }
    }
}
```
