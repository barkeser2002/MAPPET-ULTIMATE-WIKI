# IScriptEntity.clearAllRepeatingCommands

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clearAllRepeatingCommands()
```

Varlığın tekrarlanan komutlarını siler.

Bu sürümde yalnızca ilk eklenen komut hemen durur; ötekiler varlık yeniden yüklenene kadar sürer. Birden çok komut varsa her birini `removeRepeatingCommand` ile durdur.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.clearAllRepeatingCommands();
}
```
