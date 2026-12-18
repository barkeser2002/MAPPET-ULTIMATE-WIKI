# doom.js — fxResim() (satır 1485)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Resim morph'u. o: { bb: billboard, r: [x,y,z] derece (Pose), don: resmin kendi duzleminde donmesi, s: olcek, alfa: 0-1 }
// Blockbuster sirasi: resim once kendi duzleminde doner (Rotation), sonra Pose R uygulanir: once X, sonra Y, sonra Z.
// Yere yatik: r [90, 0, 0]. Bir yone bakan dik resim: r [0, -yaw, 0] (displayMorph'un yaw'i resimlere islemez).
function fxResim(dosya, renk, o)
{
    o = o || {};

    var s = o.s === undefined ? 1 : o.s;
    var rk = renk === undefined ? FXR.beyaz : renk;

    if (o.alfa !== undefined) rk = ((Math.round(sinirla(o.alfa, 0, 1) * 255) << 24) | (rk & 0xffffff));

    var poz = "S:[" + fxSayi(s) + "," + fxSayi(s) + "," + fxSayi(s) + "]";

    if (o.r) poz += ",R:[" + fxSayi(o.r[0]) + "," + fxSayi(o.r[1]) + "," + fxSayi(o.r[2]) + "]";
    if (o.p) poz += ",P:[" + fxSayi(o.p[0]) + "," + fxSayi(o.p[1]) + "," + fxSayi(o.p[2]) + "]";

    return '{Name:"blockbuster.image",Texture:"' + doku(dosya) + '",Shaded:0b,Lighting:0b,Billboard:' + (o.bb === false ? "0b" : "1b") +
        ",Color:" + fxRenk(rk) + (o.don ? ",Rotation:" + fxSayi(Math.round(o.don) % 360) : "") + ",Pose:{" + poz + "}}";
}
```
