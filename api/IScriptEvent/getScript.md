# IScriptEvent.getScript

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getScript()
```

Çalışan scriptin kimliğini (dosya adını) döndürür. Aynı scripti başka yerden çağırırken adı elle yazmamak için kullanılır.

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI(c.getScript(), "handler").background();

    c.getSubject().openUI(ui);
}

function handler(c) {}
```
