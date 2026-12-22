# IScriptServer.removeHotkey

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean removeHotkey(int keycode)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuşun tetikleyicisini siler. Tuşta atama yoksa `false` döner.

## Örnek

```javascript
function main(c)
{
    if (c.getServer().removeHotkey(34)) c.getSubject().send("G tuşu boşaltıldı.");
}
```

Ayrıca bak: [Örnek kullanım: tusSil()](../../root-scripts/doom/tusSil.md)
