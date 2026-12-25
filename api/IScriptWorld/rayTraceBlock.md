# IScriptWorld.rayTraceBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptRayTrace rayTraceBlock(double x1, double y1, double z1, double x2, double y2, double z2)
```

`rayTrace` gibidir ama varlıkları yok sayar. İki nokta arasında engel var mı diye bakmak için uygundur.

Uzun ot, meşale ve tabela gibi içinden geçilen bloklar da çarpma sayılır. İki nokta aynı bloğun içindeyse ışın hiçbir şeye çarpmamış sayılır.

**Not:** Mappet 1.3.21'den eski sürümlerde iki nokta aynı bloğun içindeyse sonuç okunurken hata oluşur.

## Örnek

```javascript
function main(c)
{
    var a = c.getSubject().getPosition();
    var b = c.getServer().getPlayer("Notch");

    if (!b || b.isSame(c.getSubject())) return;

    var hedef = b.getPosition();
    var ray = c.getWorld().rayTraceBlock(a.x, a.y + 1.6, a.z, hedef.x, hedef.y + 1.6, hedef.z);

    c.getSubject().send(ray.isBlock() ? "Arada engel var." : "Görüş açık.");
}
```

Ayrıca bak: [IScriptRayTrace](../IScriptRayTrace/index.md)
