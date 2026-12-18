# doom.js — fxParcacikNbt() (satır 1504)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Parcacik morph'u: resim morph'lari merkezden disari (out), iceri (in) ya da asagi (drop) savrulur
function fxParcacikNbt(resim, o)
{
    return '{Name:"particle",Mode:"morph",Frequency:' + (o.siklik || 1) + ",Duration:" + (o.sure || 2) + ",Delay:0,Cap:" + (o.tavan || 200) +
        ",Count:" + (o.adet || 8) + ",DX:" + fxSayi(o.dx === undefined ? 1 : o.dx).replace("f", "d") + ",DY:" + fxSayi(o.dy === undefined ? 1 : o.dy).replace("f", "d") +
        ",DZ:" + fxSayi(o.dz === undefined ? 1 : o.dz).replace("f", "d") + ",Speed:0.0d,Movement:" + snbtYazi(o.hareket || "out") +
        ",Life:" + (o.omur || 12) + ",Fade:" + (o.solma || 6) + ",Random:1b,Yaw:1b,Pitch:1b,Morph:" + resim + "}";
}
```
