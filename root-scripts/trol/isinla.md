# trol.js — isinla() (satır 600)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// kim oyuncusunu hedefP oyuncusunun yanına taşır (boyut farklıysa boyutu da değiştirir)
function isinla(c, kimAd, hedefAdi)
{
    var kim = c.getServer().getPlayer(kimAd);
    var hedef = c.getServer().getPlayer(hedefAdi);

    if (!kim || !hedef) return;

    var tp = hedef.getPosition();
    var bK = boyutNo(kim);
    var bH = boyutNo(hedef);

    if (bK !== null && bH !== null && bK !== bH)
    {
        kim.setDimension(bH);

        c.scheduleScript(3, function (ctx)
        {
            var k2 = ctx.getServer().getPlayer(kimAd);
            var h2 = ctx.getServer().getPlayer(hedefAdi);

            if (!k2 || !h2) return;

            var hp = h2.getPosition();

            k2.setPosition(hp.x, hp.y, hp.z);
        });
    }
    else
    {
        kim.setPosition(tp.x, tp.y, tp.z);
    }
}
```
