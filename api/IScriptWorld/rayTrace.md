# IScriptWorld.rayTrace

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptRayTrace rayTrace(double x1, double y1, double z1, double x2, double y2, double z2)
```

İki nokta arasında ışın gönderir ve ilk çarpılanı ([IScriptRayTrace](../IScriptRayTrace/index.md)) döndürür. Varlıkları da yakalar. Oyuncunun baktığı yer için `varlik.rayTrace(mesafe)` daha kısadır.

Başlangıç noktası bir varlığın içindeyse (örneğin oyuncunun gözü) o varlığın kendisi döner. İki nokta aynı bloğun içindeyse ışın hiçbir şeye çarpmamış sayılır (`isMissed()`).

**Not:** Mappet 1.3.21'den eski sürümlerde iki nokta aynı bloğun içindeyse sonuç okunurken hata oluşur.

## Örnek

```javascript
function main(c)
{
    var ray = c.getWorld().rayTrace(0, 70, 0, 30, 70, 0);

    if (ray.isEntity()) ray.getEntity().setBurning(5);
}
```
