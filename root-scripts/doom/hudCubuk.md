# doom.js — hudCubuk() (satır 1060)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Resimli HUD'daki enerji cubugu: resim soldan sabit kalir, Pose ile yatayda daraltilir.
// i: 0 Tech (sahnede 2. sira), 1 Magic (3. sira). Yalnizca yuzde degisince gonderilir.
function hudCubuk(p, r, i, oran)
{
    var q = Math.round(sinirla(oran, 0, 1) * 100);

    if (r.hudCubuk[i] === q) return;

    r.hudCubuk[i] = q;

    var f = q / 100;
    var snbt = '{Name:"blockbuster.image",Texture:"' + doku(i === 0 ? "cubuk_tech.png" : "cubuk_magic.png") + '",Shaded:0b,Lighting:0b';

    if (q < 100) snbt += ",Pose:{P:[" + (-(1 - f) / 2).toFixed(4) + "f,0.0f,0.0f],S:[" + f.toFixed(4) + "f,1.0f,1.0f]}";

    p.changeHUDMorph(r.hudSahne, CFG.hudIndex + 2 + i, mappet.createCompound(snbt + "}"));
}
```
