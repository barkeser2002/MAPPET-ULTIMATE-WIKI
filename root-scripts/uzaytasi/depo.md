# uzaytasi.js — depo() (satır 174)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BELLEK DEPOSU (portal / kuyu / kafes: geçici etkiler)
// ---------------------------------------------------------------------
function depo()
{
    var d = mappet.get("uz_depo_v1");

    if (d === null || d === undefined)
    {
        var HM = Java.type("java.util.HashMap");

        d = new HM();
        d.put("p", new HM());      // id -> double[] portal
        d.put("po", new HM());     // id -> sahip adı
        d.put("ku", new HM());     // id -> double[] kuyu
        d.put("kuo", new HM());
        d.put("kf", new HM());     // id -> double[] kafes
        d.put("kfo", new HM());
        d.put("kfu", new HM());    // "id:uuid" -> Boolean (kafes üyeleri)
        d.put("pcd", new HM());    // uuid -> son geçiş ms
        d.put("ctl", new HM());
        mappet.set("uz_depo_v1", d);
    }

    return d;
}
```
