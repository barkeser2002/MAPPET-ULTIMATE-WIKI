# IScriptPlayer.setHotkeyOverride

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setHotkeyOverride(boolean enabled)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Açıkken, tetikleyici atanmış tuşlar oyuncuda yalnızca tetikleyiciyi çalıştırır; tuşun Minecraft işlevi kapanır. Yetenek modu bitince `false` ile kapatmayı unutma.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.setHotkeyOverride(!p.isHotkeyOverride());
}
```

Ayrıca bak: [Tuş bypass](../../teknikler/tus-bypass.md)
