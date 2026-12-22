# Rehber: Dönen resim: havada görsel gösterme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](donen-resim-2.md)

Blockbuster'ın resim morph'u bir görseli dünyada düz bir levha olarak çizer. Portal, büyü çemberi, darbe izi gibi efektlerin çoğu budur.

```javascript
var RESIM = "https://ornek.site/portal.png";
var BOYUT = 3.0, DIKEY = -2.8;

function resimMorph(egim)
{
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + DIKEY.toFixed(3) + 'f,0.0f],'
      + 'R:[0.0f,0.0f,' + egim.toFixed(3) + 'f],'
      + 'S:[' + BOYUT.toFixed(1) + 'f,' + BOYUT.toFixed(1) + 'f,' + BOYUT.toFixed(1) + 'f]},'
      + 'Texture:"' + RESIM + '",Name:"blockbuster.image",ForcedSettings:0b}');
}
```

Alanlar: `Texture` görselin adresi ya da doku yolu, `Pose.P` konum kayması, `Pose.R` derece cinsinden dönüş (üçüncü değer levhanın kendi düzleminde dönmesi), `Pose.S` ölçek. Sayıları `toFixed` ile yazıp sonuna `f` eklemek NBT'nin ondalık sayı olarak okumasını sağlar.

Döndürme: morph'u birkaç tick'te bir, açısı artmış olarak yeniden çiz.

```javascript
var KARE = 4, DONUS = -20, MENZIL = 64;

function donKare(c, x, y, z, tick, bitis)
{
    if (tick >= bitis) return;

    var aci = ((tick / KARE) * DONUS) % 360;

    c.getWorld().displayMorph(resimMorph(aci), KARE + 2, x, y, z, 0, 0, MENZIL, null);

    c.scheduleScript(KARE - 1, function (ctx)     // içeriden n yazınca n + 1 tick bekler
    {
        donKare(ctx, x, y, z, tick + KARE, bitis);
    });
}
```

Oyuncuya dönük tutma: levha tek yüzlüdür, yandan bakınca incelir. En yakın oyuncuya döndürmek için yaw'ı hesapla ve `displayMorph`'a ver:

```javascript
function yuzYaw(x, z, oyuncu)
{
    var pp = oyuncu.getPosition();

    return Math.atan2(-(pp.x - x), pp.z - z) * 180 / Math.PI;
}
```
