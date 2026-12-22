# IScriptWorld.setFallingBlock

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity setFallingBlock(int x, int y, int z)
```

Var olan bloğu düşen bloğa çevirir ve varlığı döndürür; nokta boşsa `null`. Yer sarsıntısı efektinde blokları havaya fırlatmak için kullanılır.

## Örnek

```javascript
function main(c)
{
    var blok = c.getWorld().setFallingBlock(100, 64, 200);

    if (blok) blok.setMotion(0, 0.6, 0);
}
```

Ayrıca bak: [Küre ve dalga](../../rehberler/bloklar/kure-ve-dalga.md) · [IScriptEntity](../IScriptEntity/index.md)
