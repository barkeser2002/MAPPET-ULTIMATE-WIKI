# IScriptEvent.getSubject

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getSubject()
```

Olayın öznesini, yani olayı başlatan varlığı döndürür. Oyuncu tetikleyicilerinde bu, oyuncunun kendisidir.

Özne her olayda yoktur (sunucu olayları, konsoldan çalıştırma); o zaman `null` gelir. Oyuncuya özgü yöntem çağırmadan önce `isPlayer()` ile denetle.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (!s || !s.isPlayer()) return;

    s.send("Merhaba " + s.getName());
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
