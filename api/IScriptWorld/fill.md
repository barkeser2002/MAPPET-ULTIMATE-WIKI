# IScriptWorld.fill

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void fill(IScriptBlockState state, int x1, int y1, int z1, int x2, int y2, int z2)
void fill(IScriptBlockState state, int x1, int y1, int z1, int x2, int y2, int z2, boolean force)  // yeni sürüm
```

İki köşe arasını tek blokla doldurur (köşeler dahil).

Yeni sürümde `scripts.max_fill_volume` değerini (1.000.000 blok) aşan doldurma varsayılan olarak yine çalışır, yalnızca günlüğe uyarı yazılır; `max_fill_volume_enforce` açıksa hata verir. `force` `true` ise bu denetim atlanır.

## Örnek

```javascript
function main(c)
{
    var cam = mappet.createBlockState("minecraft:glass", 0);

    c.getWorld().fill(cam, 0, 60, 0, 10, 60, 10);
}
```

Ayrıca bak: [Yeni sürüm: toplu blok işlemleri](../../yenilikler/script/toplu-blok.md) · [IScriptBlockState](../IScriptBlockState/index.md)
