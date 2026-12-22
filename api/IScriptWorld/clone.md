# IScriptWorld.clone

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clone(int x1, int y1, int z1, int x2, int y2, int z2, int xNew, int yNew, int zNew)
void clone(int x, int y, int z, int xNew, int yNew, int zNew)
```

Bloğu ya da iki köşe arasındaki alanı kopyalar; tile entity verisi de taşınır, hava blokları atlanır.

Alan kopyalarken `xNew`, `yNew`, `zNew` köşe değil, kopyanın **ortası** olur.

## Örnek

```javascript
function main(c)
{
    // Sandığı içindekilerle birlikte kopyala
    c.getWorld().clone(100, 64, 200, 105, 64, 200);
}
```

Ayrıca bak: [Blok taşıma](../../rehberler/bloklar/blok-tasima.md)
