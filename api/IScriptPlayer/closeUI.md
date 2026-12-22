# IScriptPlayer.closeUI

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void closeUI()
```

Oyuncunun açık ekranını kapatır: script arayüzü, sandık, envanter, Mappet paneli. Oyunun duraklatma menüsünü kapatmaz.

## Örnek

```javascript
function handler(c)
{
    if (c.getSubject().getUIContext().getLast() === "kapat") c.getSubject().closeUI();
}
```
