# IScriptPlayer.setupHUD

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setupHUD(String id)
```

Mappet panelinde hazırlanmış HUD sahnesini oyuncunun ekranına koyar. Sahne bulunamazsa `false` döner.

## Örnek

```javascript
function main(c)
{
    if (!c.getSubject().setupHUD("can_cubugu")) print("HUD sahnesi yok: can_cubugu");
}
```

Ayrıca bak: [Kalıcı HUD](../../rehberler/arayuz/hud.md)
