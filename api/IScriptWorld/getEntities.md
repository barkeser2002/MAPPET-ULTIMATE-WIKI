# IScriptWorld.getEntities

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<IScriptEntity> getEntities(double x1, double y1, double z1, double x2, double y2, double z2)
List<IScriptEntity> getEntities(double x1, double y1, double z1, double x2, double y2, double z2, boolean ignoreVolumeLimit)
List<IScriptEntity> getEntities(double x, double y, double z, double radius)
List<IScriptEntity> getEntities(double x1, double y1, double z1, double x2, double y2, double z2, boolean ignoreVolumeLimit, boolean onlyLoaded)  // Mappet 1.3.38 ve üstü
```

Alandaki varlıkları liste olarak döndürür.

- İki köşeyle (kutu): kenarlar 100 bloğu aşarsa liste **boş** gelir; `ignoreVolumeLimit` doğruysa sınır kalkar
- `onlyLoaded` doğruysa yalnız yüklü chunk'lara bakar. Öteki kutu biçimleri yüklü olmayanları diskten açar; büyük kutuda bu, sunucuyu bir an dondurabilir
- Merkez ve yarıçapla (küre): yarıçap 50'yi aşarsa liste **boş** gelir

Liste, çağıran oyuncuyu da içerir; `isSame` ile ele.

**Not:** Mappet 1.3.21'den eski sürümlerde kutu biçimi chunk'ın son sırasındaki varlıkları atlayabilir; orada yarıçaplı biçimi kullan.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isPlayer() && !e.isSame(s)) s.send("Yakında: " + e.getName());
    }
}
```

Ayrıca bak: [Yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md) · [IScriptEntity](../IScriptEntity/index.md)
