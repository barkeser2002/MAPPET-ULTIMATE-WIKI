# IScriptEntity.removeRepeatingCommand

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removeRepeatingCommand(String command)
```

Tekrarlanan tek bir komutu durdurur. Metin, eklerken verilenle aynı olmalıdır.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.removeRepeatingCommand("/particle heart ~ ~2 ~ 0.2 0.2 0.2 1");
}
```
