# zamankontrol.js — depo() (satır 236)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BELLEK DEPOSU (sunucu açıkken yaşar; disk state'i şişirmez)
//  JS nesnesi değil, sadece Java koleksiyon/dizileri saklanır.
// ---------------------------------------------------------------------
function depo()
{
    var d = mappet.get("zs_depo_v3");

    if (d === null || d === undefined)
    {
        var HM = Java.type("java.util.HashMap");

        d = new HM();
        d.put("d", new HM());       // uuid -> double[] kare verisi
        d.put("m", new HM());       // uuid -> String[] kare başına morph
        d.put("h", new HM());       // uuid -> double[] meta [head, count, sonGörülme, kareNo]
        d.put("geri", new HM());    // uuid -> double[] geri sarma işi
        d.put("ileri", new HM());   // uuid -> double[] ileri atma işi
        d.put("ctl", new HM());     // genel kontrol değerleri
        d.put("dondu", new HM());   // uuid -> Boolean (bizim dondurduklarımız)
        d.put("ai", new HM());      // uuid -> Boolean (önceki AI durumu)
        d.put("hiz", new HM());     // uuid -> Double (hız kademesinden etkilenenler; son görülme tick'i)
        mappet.set("zs_depo_v3", d);
    }

    return d;
}
```
