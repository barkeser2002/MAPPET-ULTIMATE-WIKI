# IScriptEntity.kill

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void kill()
```

Varlığı öldürür (`/kill` gibi); ölüm animasyonu ve eşya düşmesi gerçekleşir. Sessizce silmek için `remove` kullan.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (e && !e.isPlayer()) e.kill();
}
```
