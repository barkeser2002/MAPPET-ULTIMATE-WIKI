# IScriptPlayer.getDisplayedHUDs

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getDisplayedHUDs()
```

Oyuncuda görünen bütün HUD sahnelerini (genel olanlar dahil) NBT olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var acik = c.getSubject().getDisplayedHUDs();

    if (!acik.has("can_cubugu")) c.getSubject().setupHUD("can_cubugu");
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
